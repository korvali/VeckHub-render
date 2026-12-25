#!/usr/bin/env python3
"""
Generate AI voiceover menggunakan edge-tts (id-ID-ArdiNeural) untuk setiap dialog
di src/dialogue.json, hitung durasi asli tiap segmen MP3, gabungkan ke
public/audio/narration.mp3 dengan jeda natural, dan tulis src/timeline.json
agar subtitle & animasi Remotion sinkron 100% dengan durasi audio TTS.
"""

import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
DIALOGUE_PATH = ROOT / "src" / "dialogue.json"
TIMELINE_PATH = ROOT / "src" / "timeline.json"
AUDIO_DIR = ROOT / "public" / "audio"
PARTS_DIR = AUDIO_DIR / "parts"
OUTPUT_MP3 = AUDIO_DIR / "narration.mp3"


def get_audio_duration_ms(file_path: Path) -> int:
    """Ambil durasi file audio dalam milidetik via ffprobe."""
    cmd = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(file_path),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    seconds = float(result.stdout.strip())
    return max(100, int(round(seconds * 1000)))


def make_silence_mp3(out_path: Path, duration_ms: int) -> None:
    """Buat file keheningan MP3 dengan sample rate 24000Hz mono (cocok dengan edge-tts)."""
    seconds = max(0.05, duration_ms / 1000.0)
    cmd = [
        "ffmpeg",
        "-y",
        "-f", "lavfi",
        "-i", "anullsrc=r=24000:cl=mono",
        "-t", f"{seconds:.3f}",
        "-c:a", "libmp3lame",
        "-b:a", "48k",
        "-ar", "24000",
        "-ac", "1",
        str(out_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def normalize_mp3(in_path: Path, out_path: Path) -> None:
    """Normalisasi format MP3 agar aman saat di-concat dengan ffmpeg."""
    cmd = [
        "ffmpeg",
        "-y",
        "-i", str(in_path),
        "-c:a", "libmp3lame",
        "-b:a", "96k",
        "-ar", "24000",
        "-ac", "1",
        str(out_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def build_word_timings(text: str, start_ms: int, duration_ms: int):
    """
    Estimasi timing tiap kata secara proporsional berdasarkan panjang kata
    di dalam durasi asli segmen edge-tts.
    """
    words = text.split()
    if not words:
        return []
    weights = [max(2, len(w.strip(".,!?;:()\"'"))) for w in words]
    total_weight = sum(weights)
    cursor = start_ms
    timings = []
    for idx, (word, w) in enumerate(zip(words, weights)):
        if idx == len(words) - 1:
            end_ms = start_ms + duration_ms
        else:
            share = int(round((w / total_weight) * duration_ms))
            end_ms = min(start_ms + duration_ms, cursor + max(60, share))
        timings.append({
            "word": word,
            "startMs": cursor,
            "endMs": end_ms,
        })
        cursor = end_ms
    return timings


async def synthesize_line(text: str, voice_cfg: dict, out_raw: Path, retries: int = 3) -> None:
    """Sintesis satu kalimat memakai edge-tts dengan retry otomatis."""
    last_err = None
    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=voice_cfg["voice"],
                rate=voice_cfg.get("rate", "+0%"),
                pitch=voice_cfg.get("pitch", "+0Hz"),
            )
            await communicate.save(str(out_raw))
            if out_raw.exists() and out_raw.stat().st_size > 200:
                return
            raise RuntimeError("File TTS kosong.")
        except Exception as err:
            last_err = err
            print(f"[edge-tts] Retry {attempt}/{retries} gagal untuk '{text[:28]}...': {err}")
            await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"Gagal generate TTS setelah {retries} percobaan: {last_err}")


async def main() -> None:
    if not DIALOGUE_PATH.exists():
        raise FileNotFoundError(f"File tidak ditemukan: {DIALOGUE_PATH}")

    dialogue = json.loads(DIALOGUE_PATH.read_text(encoding="utf-8"))
    fps = int(dialogue.get("fps", 30))
    width = int(dialogue.get("width", 720))
    height = int(dialogue.get("height", 1280))
    lead_in_ms = int(dialogue.get("leadInMs", 400))
    pause_ms = int(dialogue.get("pauseBetweenMs", 320))
    outro_hold_ms = int(dialogue.get("outroHoldMs", 900))
    voices = dialogue["voices"]
    lines = dialogue["lines"]

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    PARTS_DIR.mkdir(parents=True, exist_ok=True)

    concat_files = []
    timeline_segments = []
    cursor_ms = 0

    # Lead-in silence
    if lead_in_ms > 0:
        lead_file = PARTS_DIR / "000_leadin.mp3"
        make_silence_mp3(lead_file, lead_in_ms)
        concat_files.append(lead_file)
        cursor_ms += lead_in_ms

    pause_file = PARTS_DIR / "silence_pause.mp3"
    make_silence_mp3(pause_file, pause_ms)

    print(f"[edge-tts] Mulai sintesis {len(lines)} dialog memakai id-ID-ArdiNeural...")

    for i, item in enumerate(lines, start=1):
        speaker = item["speaker"]
        voice_cfg = voices[speaker]
        raw_mp3 = PARTS_DIR / f"{i:03d}_{item['id']}_raw.mp3"
        norm_mp3 = PARTS_DIR / f"{i:03d}_{item['id']}.mp3"

        print(f"  ({i}/{len(lines)}) [{voice_cfg['name']}] {item['text']}")
        await synthesize_line(item["text"], voice_cfg, raw_mp3)
        normalize_mp3(raw_mp3, norm_mp3)

        dur_ms = get_audio_duration_ms(norm_mp3)
        start_ms = cursor_ms
        end_ms = start_ms + dur_ms

        timeline_segments.append({
            "id": item["id"],
            "speaker": speaker,
            "speakerName": voice_cfg["name"],
            "speakerRole": voice_cfg.get("role", ""),
            "scene": item["scene"],
            "gesture": item["gesture"],
            "listenerGesture": item.get("listenerGesture", "attentive_nod"),
            "text": item["text"],
            "startMs": start_ms,
            "endMs": end_ms,
            "durationMs": dur_ms,
            "startFrame": int(round((start_ms / 1000.0) * fps)),
            "endFrame": int(round((end_ms / 1000.0) * fps)),
            "words": build_word_timings(item["text"], start_ms, dur_ms),
        })

        concat_files.append(norm_mp3)
        cursor_ms = end_ms

        if i < len(lines) and pause_ms > 0:
            concat_files.append(pause_file)
            cursor_ms += pause_ms

    # Outro hold silence
    if outro_hold_ms > 0:
        outro_file = PARTS_DIR / "999_outro.mp3"
        make_silence_mp3(outro_file, outro_hold_ms)
        concat_files.append(outro_file)
        cursor_ms += outro_hold_ms

    # Concat semua file MP3 menjadi 1 narasi utuh
    concat_list_path = PARTS_DIR / "concat.txt"
    concat_list_path.write_text(
        "\n".join(f"file '{p.resolve()}'" for p in concat_files) + "\n",
        encoding="utf-8",
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f", "concat",
            "-safe", "0",
            "-i", str(concat_list_path),
            "-c:a", "libmp3lame",
            "-b:a", "128k",
            "-ar", "24000",
            "-ac", "1",
            str(OUTPUT_MP3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    real_total_ms = get_audio_duration_ms(OUTPUT_MP3)
    final_total_ms = max(real_total_ms, cursor_ms)
    total_frames = int(round((final_total_ms / 1000.0) * fps))

    timeline = {
        "title": dialogue.get("title", "VeckHub Tutorial"),
        "voice": "id-ID-ArdiNeural",
        "audioFile": "audio/narration.mp3",
        "hasAudio": True,
        "fps": fps,
        "width": width,
        "height": height,
        "totalDurationMs": final_total_ms,
        "totalDurationSec": round(final_total_ms / 1000.0, 2),
        "totalFrames": total_frames,
        "segments": timeline_segments,
    }

    TIMELINE_PATH.write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"[DONE] Audio narasi: {OUTPUT_MP3} ({timeline['totalDurationSec']} detik)")
    print(f"[DONE] Timeline JSON: {TIMELINE_PATH} ({total_frames} frames @ {fps} fps)")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        sys.exit(130)
