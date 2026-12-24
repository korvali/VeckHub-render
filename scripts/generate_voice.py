#!/usr/bin/env python3
"""
Generator AI Voice (edge-tts id-ID-ArdiNeural) & Subtitle Sync untuk Video Remotion VeckHub.

Fitur:
- Menggunakan voice Bahasa Indonesia natural: id-ID-ArdiNeural
- Menghasilkan file MP3 per scene di public/audio/<scene_id>.mp3
- Mengukur durasi asli audio dengan ffprobe
- Mengekstrak WordBoundary & SentenceBoundary asli dari edge-tts agar subtitle 100% sinkron
- Memastikan total durasi video >= minDurationSec (default 310 detik / 5 menit 10 detik)
- Menulis src/data/timeline.json untuk dikonsumsi langsung oleh Remotion
- Menulis public/subtitles/veckhub-promo.srt sebagai file subtitle eksternal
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
SRT_PATH = SUBTITLE_DIR / "veckhub-promo.srt"


def probe_audio_duration(file_path: Path) -> float:
    """Mengukur durasi audio (detik) dengan ffprobe."""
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
    hours = ms_int // 3_600_000
    minutes = (ms_int % 3_600_000) // 60_000
    seconds = (ms_int % 60_000) // 1000
    millis = ms_int % 1000
    return f"{hours:02d}:{minutes:02d}:{seconds:02d},{millis:03d}"


def build_cues_from_words(words: List[Dict[str, Any]], max_words: int = 8) -> List[Dict[str, Any]]:
    """
    Mengelompokkan timing kata (WordBoundary) menjadi cue subtitle yang mudah dibaca
    (maksimal ~8 kata atau berhenti di tanda baca kalimat/koma).
    """
    if not words:
        return []

    cues: List[Dict[str, Any]] = []
    bucket: List[Dict[str, Any]] = []

    for w in words:
        bucket.append(w)
        ends_sentence = bool(re.search(r"[.!?]$", w["text"]))
        ends_clause = bool(re.search(r"[,;:]$", w["text"])) and len(bucket) >= 5
        if len(bucket) >= max_words or ends_sentence or ends_clause:
            cues.append(
                {
                    "text": " ".join(item["text"] for item in bucket),
                    "startMs": bucket[0]["startMs"],
                    "endMs": bucket[-1]["endMs"],
                    "words": bucket.copy(),
                }
            )
            bucket = []

    if bucket:
        cues.append(
            {
                "text": " ".join(item["text"] for item in bucket),
                "startMs": bucket[0]["startMs"],
                "endMs": bucket[-1]["endMs"],
                "words": bucket.copy(),
            }
        )

    return cues


def fallback_cues_from_text(text: str, duration_ms: float) -> List[Dict[str, Any]]:
    """Fallback proporsional berbasis jumlah karakter jika WordBoundary kosong."""
    tokens = text.split()
    if not tokens:
        return []
    total_chars = sum(len(t) for t in tokens)
    cursor = 0.0
    words: List[Dict[str, Any]] = []
    for tok in tokens:
        share = (len(tok) / total_chars) * duration_ms
        words.append(
            {
                "text": tok,
                "startMs": round(cursor, 1),
                "endMs": round(cursor + share, 1),
            }
        )
        cursor += share
    return build_cues_from_words(words, max_words=8)


async def synthesize_scene(
    scene: Dict[str, Any],
    voice: str,
    rate: str,
    pitch: str,
    out_mp3: Path,
) -> Dict[str, Any]:
    """Men-generate MP3 + menangkap WordBoundary asli dari edge-tts."""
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
                words.append(
                    {
                        "text": chunk["text"],
                        "startMs": round(start_ms, 1),
                        "endMs": round(start_ms + dur_ms, 1),
                    }
                )
            elif ctype == "SentenceBoundary":
                start_ms = chunk["offset"] / 10_000.0
                dur_ms = chunk["duration"] / 10_000.0
                sentences.append(
                    {
                        "text": chunk["text"],
                        "startMs": round(start_ms, 1),
                        "endMs": round(start_ms + dur_ms, 1),
                    }
                )

    audio_dur_sec = probe_audio_duration(out_mp3)

    if words:
        cues = build_cues_from_words(words, max_words=8)
    elif sentences:
        cues = sentences
    else:
        cues = fallback_cues_from_text(text, audio_dur_sec * 1000.0)

    return {
        "audioDurationSec": round(audio_dur_sec, 3),
        "subtitles": cues,
    }


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SUBTITLE_DIR.mkdir(parents=True, exist_ok=True)

    with open(SCRIPT_PATH, "r", encoding="utf-8") as f:
        script = json.load(f)

    voice = os.environ.get("EDGE_TTS_VOICE", script.get("voice", "id-ID-ArdiNeural"))
    rate = os.environ.get("EDGE_TTS_RATE", script.get("rate", "-4%"))
    pitch = os.environ.get("EDGE_TTS_PITCH", script.get("pitch", "+0Hz"))
    fps = int(script.get("fps", 30))
    width = int(script.get("width", 1920))
    height = int(script.get("height", 1080))
    min_duration_sec = float(script.get("minDurationSec", 310))
    pad_before = float(script.get("paddingBeforeSec", 0.4))
    pad_after = float(script.get("paddingAfterSec", 1.1))

    print(f"🎙️  Generating VeckHub AI voiceover dengan edge-tts")
    print(f"   Voice : {voice} | Rate: {rate} | Pitch: {pitch}")
    print(f"   Scenes: {len(script['scenes'])} | FPS: {fps} | Target min: {min_duration_sec:.0f}s")

    timeline_scenes: List[Dict[str, Any]] = []
    current_frame = 0

    for idx, scene in enumerate(script["scenes"], start=1):
        mp3_name = f"{scene['id']}.mp3"
        out_mp3 = AUDIO_DIR / mp3_name
        print(f"  [{idx:02d}/{len(script['scenes']):02d}] {scene['id']} ... ", end="", flush=True)

        result = await synthesize_scene(scene, voice, rate, pitch, out_mp3)
        audio_dur = result["audioDurationSec"]
        scene_dur_sec = pad_before + audio_dur + pad_after
        dur_frames = int(math.ceil(scene_dur_sec * fps))

        offset_ms = pad_before * 1000.0
        shifted_cues = []
        for cue in result["subtitles"]:
            shifted_words = [
                {
                    "text": w["text"],
                    "startMs": round(w["startMs"] + offset_ms, 1),
                    "endMs": round(w["endMs"] + offset_ms, 1),
                }
                for w in cue.get("words", [])
            ]
            shifted_cues.append(
                {
                    "text": cue["text"],
                    "startMs": round(cue["startMs"] + offset_ms, 1),
                    "endMs": round(cue["endMs"] + offset_ms, 1),
                    "words": shifted_words,
                }
            )

        timeline_scenes.append(
            {
                "id": scene["id"],
                "chapter": scene["chapter"],
                "title": scene["title"],
                "subtitle": scene["subtitle"],
                "narration": scene["narration"],
                "audioFile": f"audio/{mp3_name}",
                "startFrame": current_frame,
                "durationInFrames": dur_frames,
                "audioDurationSec": audio_dur,
                "paddingBeforeSec": pad_before,
                "subtitles": shifted_cues,
            }
        )
        current_frame += dur_frames
        print(f"{audio_dur:.2f}s audio -> {dur_frames} frames ({dur_frames / fps:.2f}s)")

    # Safety floor: pastikan total video minimal >= min_duration_sec (default 310s / >5 menit)
    total_sec = current_frame / fps
    if total_sec < min_duration_sec and timeline_scenes:
        extra_sec = min_duration_sec - total_sec
        extra_per_scene = int(math.ceil((extra_sec / len(timeline_scenes)) * fps))
        print(f"⏱️  Menambah {extra_per_scene / fps:.2f}s jeda transisi per scene agar >= {min_duration_sec:.0f}s")
        cursor = 0
        for s in timeline_scenes:
            s["startFrame"] = cursor
            s["durationInFrames"] += extra_per_scene
            cursor += s["durationInFrames"]
        current_frame = cursor
        total_sec = current_frame / fps

    # Bangun file SRT eksternal yang tersinkronisasi penuh
    srt_lines: List[str] = []
    cue_num = 1
    for s in timeline_scenes:
        scene_offset_ms = (s["startFrame"] / fps) * 1000.0
        for cue in s["subtitles"]:
            start_ms = scene_offset_ms + cue["startMs"]
            end_ms = scene_offset_ms + cue["endMs"]
            srt_lines.append(str(cue_num))
            srt_lines.append(f"{format_srt_time(start_ms)} --> {format_srt_time(end_ms)}")
            srt_lines.append(cue["text"])
            srt_lines.append("")
            cue_num += 1

    with open(SRT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    timeline_payload = {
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

    with open(TIMELINE_PATH, "w", encoding="utf-8") as f:
        json.dump(timeline_payload, f, ensure_ascii=False, indent=2)

    mins = int(total_sec // 60)
    secs = total_sec % 60
    print(f"\n✅ Selesai!")
    print(f"   Total durasi : {mins}m {secs:04.1f}s ({current_frame} frames @ {fps}fps)")
    print(f"   Timeline JSON: {TIMELINE_PATH}")
    print(f"   Subtitle SRT : {SRT_PATH}")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"❌ Gagal generate AI voice: {exc}", file=sys.stderr)
        sys.exit(1)
