#!/usr/bin/env python3
"""
Generator AI Voiceover untuk Video Tutorial 60 Detik VeckHub (Remotion 9:16)
Menggunakan edge-tts dengan suara id-ID-ArdiNeural.

Output:
  - public/audio-tutorial/<scene_id>.mp3
  - src/tutorial-meta.json (durasi asli per scene dalam detik & frame @30fps)
"""

import argparse
import asyncio
import json
import math
import subprocess
import sys
from pathlib import Path

import edge_tts

FPS = 30
MAX_TOTAL_SECONDS = 60.0
SCENE_PADDING_SECONDS = 0.35

VOICE_NAME = "id-ID-ArdiNeural"

SCENES = [
    {
        "id": "01-tut-hook",
        "title": "Intro",
        "narration": (
            "Belum pernah pakai terminal? Tenang! "
            "Dalam enam puluh detik, kamu sudah bisa jago pakai VeckHub."
        ),
    },
    {
        "id": "02-tut-help",
        "title": "1. Ketik help",
        "narration": (
            "Pertama, buka veckhub dot cc lalu ketik help di kolom bawah. "
            "VeckHub akan memutar tutorial interaktif langkah demi langkah otomatis."
        ),
    },
    {
        "id": "03-tut-echo",
        "title": "2. Contoh echo",
        "narration": (
            "Coba perintah paling simpel: ketik echo Halo VeckHub lalu tekan Enter. "
            "Teksnya langsung muncul di layar dengan tanda centang hijau."
        ),
    },
    {
        "id": "04-tut-perintah",
        "title": "3. Ketik perintah",
        "narration": (
            "Bingung mau pakai tool apa? Ketik perintah. "
            "Semua daftar tools yang tersedia di VeckHub langsung tampil rapi."
        ),
    },
    {
        "id": "05-tut-shortcut",
        "title": "4. Singkatan v & Share",
        "narration": (
            "Biar lebih cepat, gunakan huruf v sebagai singkatan VeckHub, misalnya v ip. "
            "Kalau sudah berhasil, klik tombol Share untuk menyalin tautan perintahnya."
        ),
    },
    {
        "id": "06-tut-cta",
        "title": "Selesai & CTA",
        "narration": (
            "Tekan Escape untuk membatalkan ketikan, atau ketik clear untuk membersihkan layar. "
            "Yuk coba sekarang di veckhub dot cc!"
        ),
    },
]


def get_audio_duration(file_path: Path) -> float:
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


async def synthesize_scene(
    scene: dict, output_dir: Path, voice: str, rate: str, pitch: str
) -> dict:
    audio_path = output_dir / f"{scene['id']}.mp3"
    communicate = edge_tts.Communicate(
        text=scene["narration"],
        voice=voice,
        rate=rate,
        pitch=pitch,
    )
    await communicate.save(str(audio_path))
    raw_duration = get_audio_duration(audio_path)
    padded_duration = round(raw_duration + SCENE_PADDING_SECONDS, 3)
    frames = max(30, int(math.ceil(padded_duration * FPS)))

    print(
        f"[OK] {scene['id']} -> {raw_duration:.2f}s (padded: {padded_duration:.2f}s, {frames} frames)"
    )
    return {
        "id": scene["id"],
        "title": scene["title"],
        "audioFile": f"audio-tutorial/{scene['id']}.mp3",
        "audioDurationSec": round(raw_duration, 3),
        "durationSec": round(frames / FPS, 3),
        "frames": frames,
    }


async def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate VeckHub 60s tutorial voiceover using edge-tts."
    )
    parser.add_argument("--voice", default=VOICE_NAME)
    parser.add_argument("--rate", default="+10%", help="Sedikit cepat agar pas <= 60 detik")
    parser.add_argument("--pitch", default="+0Hz")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    audio_dir = repo_root / "public" / "audio-tutorial"
    meta_path = repo_root / "src" / "tutorial-meta.json"
    audio_dir.mkdir(parents=True, exist_ok=True)
    meta_path.parent.mkdir(parents=True, exist_ok=True)

    print(
        f"Generating tutorial voiceover with {args.voice} (rate={args.rate}, pitch={args.pitch})..."
    )
    scenes_meta = []
    for scene in SCENES:
        meta = await synthesize_scene(scene, audio_dir, args.voice, args.rate, args.pitch)
        scenes_meta.append(meta)

    total_frames = sum(item["frames"] for item in scenes_meta)
    total_duration_sec = round(total_frames / FPS, 3)

    payload = {
        "voice": args.voice,
        "rate": args.rate,
        "pitch": args.pitch,
        "fps": FPS,
        "hasAudio": True,
        "totalFrames": total_frames,
        "totalDurationSec": total_duration_sec,
        "scenes": scenes_meta,
    }

    meta_path.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"\nSaved metadata -> {meta_path}")
    print(
        f"Total duration : {total_duration_sec:.2f}s / {total_frames} frames (limit: {MAX_TOTAL_SECONDS:.0f}s)"
    )

    if total_duration_sec > MAX_TOTAL_SECONDS:
        print(
            f"ERROR: Durasi ({total_duration_sec:.2f}s) melebihi 60 detik! Naikkan --rate (misalnya +15%).",
            file=sys.stderr,
        )
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
