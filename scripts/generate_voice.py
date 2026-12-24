#!/usr/bin/env python3
"""
Generator AI Voice (edge-tts id-ID-ArdiNeural) & Subtitle Sync untuk VeckHub Shorts (1 menit, 9:16).
"""

import asyncio
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT / "src" / "data" / "script.json"
TIMELINE_PATH = ROOT / "src" / "data" / "timeline.json"
AUDIO_DIR = ROOT / "public" / "audio"
SUBTITLE_DIR = ROOT / "public" / "subtitles"
SRT_PATH = SUBTITLE_DIR / "veckhub-shorts-9x16.srt"


def probe_audio_duration(file_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(file_path),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(result.stdout.strip())


def format_srt_time(ms: float) -> str:
    ms_int = max(0, int(round(ms)))
    h = ms_int // 3_600_000
    m = (ms_int % 3_600_000) // 60_000
    s = (ms_int % 60_000) // 1000
    ms_rem = ms_int % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms_rem:03d}"


def build_cues_from_words(words: List[Dict[str, Any]], max_words: int = 4) -> List[Dict[str, Any]]:
    """Short punchy 3-4 word subtitle cues ideal for 9:16 vertical videos."""
    if not words:
        return []
    cues: List[Dict[str, Any]] = []
    bucket: List[Dict[str, Any]] = []
    for w in words:
        bucket.append(w)
        ends_sentence = bool(re.search(r"[.!?]$", w["text"]))
        ends_clause = bool(re.search(r"[,;:]$", w["text"])) and len(bucket) >= 2
        if len(bucket) >= max_words or ends_sentence or ends_clause:
            cues.append(
                {
                    "text": " ".join(x["text"] for x in bucket),
                    "startMs": bucket[0]["startMs"],
                    "endMs": bucket[-1]["endMs"],
                    "words": bucket.copy(),
                }
            )
            bucket = []
    if bucket:
        cues.append(
            {
                "text": " ".join(x["text"] for x in bucket),
                "startMs": bucket[0]["startMs"],
                "endMs": bucket[-1]["endMs"],
                "words": bucket.copy(),
            }
        )
    return cues


def fallback_cues_from_text(text: str, duration_ms: float) -> List[Dict[str, Any]]:
    tokens = text.split()
    if not tokens:
        return []
    total_chars = sum(len(t) for t in tokens)
    cursor = 0.0
    words = []
    for tok in tokens:
        share = (len(tok) / total_chars) * duration_ms
        words.append({"text": tok, "startMs": round(cursor, 1), "endMs": round(cursor + share, 1)})
        cursor += share
    return build_cues_from_words(words, max_words=4)


async def synthesize_scene(scene: Dict[str, Any], voice: str, rate: str, pitch: str, out_mp3: Path) -> Dict[str, Any]:
    text = scene["narration"].strip()
    communicate = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )
    words: List[Dict[str, Any]] = []
    sentences: List[Dict[str, Any]] = []
    with open(out_mp3, "wb") as f:
        async for chunk in communicate.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                f.write(chunk["data"])
            elif ctype == "WordBoundary":
                start_ms = chunk["offset"] / 10_000.0
                dur_ms = chunk["duration"] / 10_000.0
                words.append({"text": chunk["text"], "startMs": round(start_ms, 1), "endMs": round(start_ms + dur_ms, 1)})
            elif ctype == "SentenceBoundary":
                start_ms = chunk["offset"] / 10_000.0
                dur_ms = chunk["duration"] / 10_000.0
                sentences.append({"text": chunk["text"], "startMs": round(start_ms, 1), "endMs": round(start_ms + dur_ms, 1)})

    audio_dur = probe_audio_duration(out_mp3)
    if words:
        cues = build_cues_from_words(words, max_words=4)
    elif sentences:
        cues = sentences
    else:
        cues = fallback_cues_from_text(text, audio_dur * 1000.0)
    return {"audioDurationSec": round(audio_dur, 3), "subtitles": cues}


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SUBTITLE_DIR.mkdir(parents=True, exist_ok=True)

    with open(SCRIPT_PATH, "r", encoding="utf-8") as f:
        script = json.load(f)

    voice = os.environ.get("EDGE_TTS_VOICE", script.get("voice", "id-ID-ArdiNeural"))
    rate = os.environ.get("EDGE_TTS_RATE", script.get("rate", "+2%"))
    pitch = os.environ.get("EDGE_TTS_PITCH", script.get("pitch", "+0Hz"))
    fps = int(script.get("fps", 30))
    width = int(script.get("width", 1080))
    height = int(script.get("height", 1920))
    min_sec = float(script.get("minDurationSec", 58))
    pad_before = float(script.get("paddingBeforeSec", 0.2))
    pad_after = float(script.get("paddingAfterSec", 0.45))

    print(f"🎙️ Generating VeckHub Shorts 9:16 voiceover ({voice}, rate={rate})")
    timeline_scenes = []
    current_frame = 0

    for idx, scene in enumerate(script["scenes"], start=1):
        mp3_name = f"{scene['id']}.mp3"
        out_mp3 = AUDIO_DIR / mp3_name
        print(f"  [{idx:02d}/{len(script['scenes']):02d}] {scene['id']} ... ", end="", flush=True)
        res = await synthesize_scene(scene, voice, rate, pitch, out_mp3)
        audio_dur = res["audioDurationSec"]
        dur_frames = int(math.ceil((pad_before + audio_dur + pad_after) * fps))
        offset_ms = pad_before * 1000.0

        shifted_cues = []
        for cue in res["subtitles"]:
            shifted_cues.append({
                "text": cue["text"],
                "startMs": round(cue["startMs"] + offset_ms, 1),
                "endMs": round(cue["endMs"] + offset_ms, 1),
                "words": [
                    {"text": w["text"], "startMs": round(w["startMs"] + offset_ms, 1), "endMs": round(w["endMs"] + offset_ms, 1)}
                    for w in cue.get("words", [])
                ],
            })

        timeline_scenes.append({
            "id": scene["id"],
            "chapter": scene["chapter"],
            "title": scene["title"],
            "narration": scene["narration"],
            "audioFile": f"audio/{mp3_name}",
            "startFrame": current_frame,
            "durationInFrames": dur_frames,
            "audioDurationSec": audio_dur,
            "paddingBeforeSec": pad_before,
            "subtitles": shifted_cues,
        })
        current_frame += dur_frames
        print(f"{audio_dur:.2f}s -> {dur_frames} frames")

    total_sec = current_frame / fps
    if total_sec < min_sec and timeline_scenes:
        extra_per = int(math.ceil(((min_sec - total_sec) / len(timeline_scenes)) * fps))
        cursor = 0
        for s in timeline_scenes:
            s["startFrame"] = cursor
            s["durationInFrames"] += extra_per
            cursor += s["durationInFrames"]
        current_frame = cursor
        total_sec = current_frame / fps

    srt_lines = []
    cue_num = 1
    for s in timeline_scenes:
        scene_offset_ms = (s["startFrame"] / fps) * 1000.0
        for cue in s["subtitles"]:
            srt_lines.extend([
                str(cue_num),
                f"{format_srt_time(scene_offset_ms + cue['startMs'])} --> {format_srt_time(scene_offset_ms + cue['endMs'])}",
                cue["text"],
                "",
            ])
            cue_num += 1

    SRT_PATH.write_text("\n".join(srt_lines), encoding="utf-8")

    payload = {
        "title": script["title"],
        "voice": voice,
        "fps": fps,
        "width": width,
        "height": height,
        "totalDurationSec": round(total_sec, 2),
        "totalFrames": current_frame,
        "generatedBy": "edge-tts",
        "scenes": timeline_scenes,
    }
    TIMELINE_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n✅ Total durasi: {total_sec:.1f}s ({current_frame} frames @ {fps}fps)")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"❌ Gagal: {exc}", file=sys.stderr)
        sys.exit(1)
