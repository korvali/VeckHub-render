#!/usr/bin/env python3
"""
Generate AI voiceover (edge-tts id-ID-ArdiNeural) untuk animasi
"VeckHub untuk Pemula dalam 1 Menit" (9:16, 1080x1920, 30fps).
"""

import asyncio
import json
import os
import subprocess
from pathlib import Path

import edge_tts

VOICE = os.environ.get("TTS_VOICE", "id-ID-ArdiNeural")
RATE = os.environ.get("TTS_RATE", "+10%")
PITCH = os.environ.get("TTS_PITCH", "+0Hz")
FPS = 30
TAIL_BUFFER_SEC = 0.35

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
TIMING_PATH = ROOT / "src" / "timing.json"

SCENES = [
    {
        "id": "scene_01",
        "title": "Kok Layarnya Hitam?",
        "text": "Baru buka VeckHub dan kaget lihat layar hitam kayak hacker? Tenang, ini nggak seseram kelihatannya kok!",
    },
    {
        "id": "scene_02",
        "title": "Apa Itu VeckHub?",
        "text": "Bayangin VeckHub itu seperti kotak perkakas digital. Semua tools penting dikumpulkan di satu web gratis, tanpa perlu download atau bikin akun.",
    },
    {
        "id": "scene_03",
        "title": "Maksud Simbol Terminal",
        "text": "Lihat tanda panah kecil di bawah? Itu tempat kamu nyuruh VeckHub bekerja. Cukup ketik perintah sederhana, tekan Enter, dan hasilnya langsung muncul di layar!",
    },
    {
        "id": "scene_04",
        "title": "3 Perintah Wajib Pemula",
        "text": "Baru pertama kali? Hafal tiga kata ini saja: help untuk tutorial, perintah untuk lihat semua tools, dan clear untuk membersihkan layar.",
    },
    {
        "id": "scene_05",
        "title": "Malas Hafal? Pakai Mode AI",
        "text": "Nggak mau ribet hafalin perintah? Klik mode AI! Kamu tinggal ngobrol pakai bahasa biasa, biar AI yang menerjemahkannya otomatis.",
    },
    {
        "id": "scene_06",
        "title": "Ayo Coba Sekarang",
        "text": "Gampang banget, kan? Langsung coba gratis di veckhub dot cc dan ketik help!",
    },
]


def get_mp3_duration_seconds(path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(path),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(result.stdout.strip())


async def synthesize_scene(scene: dict) -> Path:
    out_path = AUDIO_DIR / f"{scene['id']}.mp3"
    comm = edge_tts.Communicate(
        text=scene["text"],
        voice=VOICE,
        rate=RATE,
        pitch=PITCH,
    )
    await comm.save(str(out_path))
    return out_path


def concat_full_audio(mp3_files: list[Path], output_path: Path) -> None:
    list_file = AUDIO_DIR / "_concat_list.txt"
    list_file.write_text("\n".join(f"file '{p.name}'" for p in mp3_files), encoding="utf-8")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(list_file),
            "-c",
            "copy",
            str(output_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    list_file.unlink(missing_ok=True)


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Generating 1-minute beginner voiceover ({VOICE}, rate={RATE})...")

    timing_scenes = []
    mp3_files = []
    total_frames = 0

    for scene in SCENES:
        out_path = await synthesize_scene(scene)
        mp3_files.append(out_path)
        audio_sec = get_mp3_duration_seconds(out_path)
        scene_sec = round(audio_sec + TAIL_BUFFER_SEC, 2)
        duration_frames = int(round(scene_sec * FPS))

        timing_scenes.append(
            {
                "id": scene["id"],
                "title": scene["title"],
                "audioFile": f"audio/{scene['id']}.mp3",
                "audioDurationSec": round(audio_sec, 3),
                "durationSec": scene_sec,
                "startFrame": total_frames,
                "durationInFrames": duration_frames,
                "text": scene["text"],
            }
        )
        total_frames += duration_frames
        print(f"  [OK] {scene['id']}: {audio_sec:.2f}s -> {duration_frames} frames")

    total_sec = total_frames / FPS
    concat_full_audio(mp3_files, AUDIO_DIR / "full_narration.mp3")

    timing_data = {
        "hasAudio": True,
        "voice": VOICE,
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_sec, 2),
        "scenes": timing_scenes,
    }
    TIMING_PATH.write_text(json.dumps(timing_data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSelesai! Total durasi: {total_sec:.2f}s ({total_frames} frames)")


if __name__ == "__main__":
    asyncio.run(main())
