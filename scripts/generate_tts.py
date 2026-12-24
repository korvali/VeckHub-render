#!/usr/bin/env python3
"""
Generate AI voice narration using Microsoft Edge TTS (id-ID-ArdiNeural)
and build frame-accurate Remotion timeline + synchronized SRT subtitles.

Usage:
    python scripts/generate_tts.py --voice id-ID-ArdiNeural --rate +0% --fps 30
"""

import argparse
import asyncio
import json
import math
import os
import subprocess
from pathlib import Path
from typing import Any, Dict, List

import edge_tts

try:
    from mutagen.mp3 import MP3
except ImportError:
    MP3 = None

ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT / "scripts" / "narration_script.json"
AUDIO_DIR = ROOT / "public" / "audio"
SUBTITLE_DIR = ROOT / "public" / "subtitles"
TIMELINE_PATH = ROOT / "src" / "data" / "timeline.json"


def format_srt_time(ms: float) -> str:
    ms_int = max(0, int(round(ms)))
    hours = ms_int // 3_600_000
    ms_int %= 3_600_000
    minutes = ms_int // 60_000
    ms_int %= 60_000
    seconds = ms_int // 1_000
    millis = ms_int % 1_000
    return f"{hours:02d}:{minutes:02d}:{seconds:02d},{millis:03d}"


def get_mp3_duration_ms(mp3_path: Path) -> float:
    """Measure exact MP3 duration via mutagen, falling back to ffprobe."""
    if MP3 is not None:
        try:
            audio = MP3(str(mp3_path))
            return float(audio.info.length) * 1000.0
        except Exception:
            pass

    try:
        out = subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(mp3_path),
            ],
            text=True,
        ).strip()
        return float(out) * 1000.0
    except Exception:
        return 0.0


def group_words_into_cues(
    words: List[Dict[str, Any]],
    lead_in_ms: int,
    max_words: int = 8,
    max_chars: int = 46,
) -> List[Dict[str, Any]]:
    """Group exact edge-tts WordBoundary timestamps into readable subtitle cues."""
    cues: List[Dict[str, Any]] = []
    buf: List[Dict[str, Any]] = []
    char_count = 0

    def flush():
        nonlocal buf, char_count
        if not buf:
            return
        text = " ".join(w["text"] for w in buf).strip()
        # Clean spacing before punctuation
        for p in [",", ".", "!", "?", ":", ";"]:
            text = text.replace(f" {p}", p)
        cues.append(
            {
                "text": text,
                "startMs": round(buf[0]["startMs"] + lead_in_ms),
                "endMs": round(buf[-1]["endMs"] + lead_in_ms + 80),
                "words": [
                    {
                        "text": w["text"],
                        "startMs": round(w["startMs"] + lead_in_ms),
                        "endMs": round(w["endMs"] + lead_in_ms),
                    }
                    for w in buf
                ],
            }
        )
        buf = []
        char_count = 0

    for i, w in enumerate(words):
        token = w["text"].strip()
        if not token:
            continue
        next_chars = char_count + len(token) + (1 if buf else 0)
        pause_gap = 0
        if buf:
            pause_gap = w["startMs"] - buf[-1]["endMs"]

        # Start new cue if buffer is full or there is a natural speech pause
        if buf and (len(buf) >= max_words or next_chars > max_chars or pause_gap > 520):
            flush()

        buf.append(w)
        char_count = sum(len(x["text"]) for x in buf) + max(0, len(buf) - 1)

        # Prefer breaking cleanly on sentence-ending punctuation
        if token.endswith((".", "!", "?", ";")) and len(buf) >= 3:
            flush()
        elif token.endswith(",") and len(buf) >= 6:
            flush()

    flush()

    # Prevent overlap between consecutive cues
    for i in range(len(cues) - 1):
        if cues[i]["endMs"] > cues[i + 1]["startMs"]:
            cues[i]["endMs"] = max(cues[i]["startMs"] + 120, cues[i + 1]["startMs"] - 20)

    return cues


def fallback_cues_from_text(
    text: str, audio_duration_ms: float, lead_in_ms: int
) -> List[Dict[str, Any]]:
    """Fallback proportional word timing if WordBoundary events are unavailable."""
    raw_words = text.split()
    if not raw_words:
        return []
    weights = [max(1, len(w.strip(".,!?;:"))) for w in raw_words]
    total_w = sum(weights)
    cursor = 0.0
    word_entries: List[Dict[str, Any]] = []
    for w, wt in zip(raw_words, weights):
        dur = (wt / total_w) * audio_duration_ms
        word_entries.append({"text": w, "startMs": cursor, "endMs": cursor + dur})
        cursor += dur
    return group_words_into_cues(word_entries, lead_in_ms=lead_in_ms)


async def synthesize_scene(
    scene: Dict[str, Any], voice: str, rate: str, lead_in_ms: int
) -> Dict[str, Any]:
    out_mp3 = AUDIO_DIR / f"{scene['id']}.mp3"
    print(f"[TTS] Generating {scene['id']} ({voice}, rate={rate})...")

    words: List[Dict[str, Any]] = []
    communicate = edge_tts.Communicate(
        text=scene["narration"],
        voice=voice,
        rate=rate,
        boundary="WordBoundary",
    )

    with open(out_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_ms = chunk["offset"] / 10_000.0
                dur_ms = chunk["duration"] / 10_000.0
                words.append(
                    {
                        "text": chunk["text"],
                        "startMs": start_ms,
                        "endMs": start_ms + max(dur_ms, 80.0),
                    }
                )

    measured_ms = get_mp3_duration_ms(out_mp3)
    if measured_ms <= 0 and words:
        measured_ms = words[-1]["endMs"] + 250.0
    if measured_ms <= 0:
        raise RuntimeError(f"Could not determine duration for {out_mp3}")

    if words:
        cues = group_words_into_cues(words, lead_in_ms=lead_in_ms)
    else:
        print(f"  [WARN] No WordBoundary events for {scene['id']}; using proportional timing.")
        cues = fallback_cues_from_text(scene["narration"], measured_ms, lead_in_ms=lead_in_ms)

    print(f"  -> {measured_ms/1000.0:.2f}s audio, {len(cues)} subtitle cues")
    return {
        "audioDurationMs": round(measured_ms),
        "cues": cues,
        "hasAudio": True,
    }


async def main() -> None:
    parser = argparse.ArgumentParser(description="Generate edge-tts audio & synced timeline")
    parser.add_argument("--voice", default="id-ID-ArdiNeural")
    parser.add_argument("--rate", default="+0%")
    parser.add_argument("--fps", type=int, default=30)
    args = parser.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SUBTITLE_DIR.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)

    with open(SCRIPT_PATH, "r", encoding="utf-8") as f:
        script = json.load(f)

    fps = args.fps
    lead_in_ms = int(script.get("leadInMs", 350))
    tail_out_ms = int(script.get("tailOutMs", 750))

    timeline_scenes: List[Dict[str, Any]] = []
    srt_lines: List[str] = []
    srt_index = 1
    current_start_frame = 0

    for scene in script["scenes"]:
        res = await synthesize_scene(scene, args.voice, args.rate, lead_in_ms)
        scene_duration_ms = lead_in_ms + res["audioDurationMs"] + tail_out_ms
        duration_in_frames = math.ceil((scene_duration_ms / 1000.0) * fps)
        scene_global_start_ms = (current_start_frame / fps) * 1000.0

        for cue in res["cues"]:
            srt_lines.append(str(srt_index))
            srt_lines.append(
                f"{format_srt_time(scene_global_start_ms + cue['startMs'])} --> "
                f"{format_srt_time(scene_global_start_ms + cue['endMs'])}"
            )
            srt_lines.append(cue["text"])
            srt_lines.append("")
            srt_index += 1

        timeline_scenes.append(
            {
                "id": scene["id"],
                "chapter": scene["chapter"],
                "title": scene["title"],
                "subtitle": scene["subtitle"],
                "narration": scene["narration"],
                "audioFile": f"audio/{scene['id']}.mp3",
                "hasAudio": res["hasAudio"],
                "leadInMs": lead_in_ms,
                "audioDurationMs": res["audioDurationMs"],
                "durationMs": round((duration_in_frames / fps) * 1000.0),
                "startFrame": current_start_frame,
                "durationInFrames": duration_in_frames,
                "cues": res["cues"],
            }
        )
        current_start_frame += duration_in_frames

    total_duration_ms = round((current_start_frame / fps) * 1000.0)
    timeline = {
        "title": script["title"],
        "voice": args.voice,
        "rate": args.rate,
        "fps": fps,
        "width": int(script.get("width", 1920)),
        "height": int(script.get("height", 1080)),
        "totalFrames": current_start_frame,
        "totalDurationMs": total_duration_ms,
        "isEstimatedTiming": False,
        "scenes": timeline_scenes,
    }

    with open(TIMELINE_PATH, "w", encoding="utf-8") as f:
        json.dump(timeline, f, ensure_ascii=False, indent=2)

    srt_path = SUBTITLE_DIR / "veckhub.srt"
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    mins = int((total_duration_ms / 1000.0) // 60)
    secs = (total_duration_ms / 1000.0) % 60
    print(f"\n[DONE] Total duration: {mins}m {secs:.2f}s ({current_start_frame} frames @ {fps} fps)")
    print(f"[DONE] Saved timeline -> {TIMELINE_PATH}")
    print(f"[DONE] Saved SRT      -> {srt_path}")


if __name__ == "__main__":
    asyncio.run(main())
