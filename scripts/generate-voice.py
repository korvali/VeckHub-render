#!/usr/bin/env python3
"""
Generator AI Voiceover untuk Video Promosi VeckHub (Remotion 9:16)
Menggunakan edge-tts dengan suara id-ID-ArdiNeural.

Output:
  - public/audio/<scene_id>.mp3
  - src/voiceover-meta.json (durasi asli per scene dalam detik & frame @30fps)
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
MAX_TOTAL_SECONDS = 180.0
SCENE_PADDING_SECONDS = 0.45

VOICE_NAME = "id-ID-ArdiNeural"

SCENES = [
    {
        "id": "01-hook",
        "title": "Hook",
        "narration": (
            "Capek buka puluhan tab cuma buat pakai tools yang berbeda-beda? "
            "Belum lagi iklan, wajib daftar akun, dan batas pemakaian. "
            "Kenalin, VeckHub!"
        ),
    },
    {
        "id": "02-definition",
        "title": "Definisi VeckHub",
        "narration": (
            "VeckHub adalah terminal platform yang menyediakan berbagai macam tools "
            "untuk semua kalangan, cukup di dalam satu aplikasi web ringan. "
            "Bentuknya simpel seperti terminal, tapi bisa langsung dipakai siapa saja dari browser."
        ),
    },
    {
        "id": "03-why",
        "title": "Mengapa Harus VeckHub?",
        "narration": (
            "Kenapa harus VeckHub? Pertama, seratus persen gratis tanpa biaya tersembunyi. "
            "Kedua, tidak perlu login atau bikin akun. "
            "Dan ketiga, tidak ada limit pemakaian. Buka veckhub dot cc, langsung gas!"
        ),
    },
    {
        "id": "04-privacy",
        "title": "Privasi 100% Lokal",
        "narration": (
            "Soal privasi, semua pemrosesan dijalankan langsung di browser kamu tanpa server VeckHub. "
            "Tim VeckHub tidak menyimpan, tidak mencatat, dan tidak mengetahui aktivitas, file, "
            "maupun kredensial seperti token atau API Key yang kamu masukkan. "
            "Jika terhubung ke layanan pihak ketiga, koneksi berjalan langsung dari browser kamu."
        ),
    },
    {
        "id": "05-ai-mode",
        "title": "Mode AI Terintegrasi",
        "narration": (
            "VeckHub juga punya Mode AI yang menerjemahkan perintahmu menjadi eksekusi tools. "
            "Pilih penyedia favoritmu: OpenAI dengan gpt-4o-mini, Gemini dengan gemini-2.5-flash, "
            "Groq dengan llama-3.3-70b-versatile, atau BYOS dengan server sendiri. "
            "Nama model bisa diubah bebas, lengkap dengan kepribadian AI kustom yang tersimpan lokal di browser."
        ),
    },
    {
        "id": "06-terminal-ux",
        "title": "Cepat & Ramah Pemula",
        "narration": (
            "Bukan anak IT? Tenang saja. Ketik help untuk melihat tutorial interaktif langkah demi langkah. "
            "Ketik perintah untuk melihat semua tools yang tersedia. "
            "Pakai singkatan huruf v sebagai pengganti VeckHub, misalnya v ip. "
            "Setiap hasil perintah juga dilengkapi tombol Share untuk langsung membagikan tautan perintahnya."
        ),
    },
    {
        "id": "07-addon-rain",
        "title": "Add-on, Riwayat & Easter Egg",
        "narration": (
            "Masih kurang? Kamu bisa mengaktifkan ekstensi tambahan lewat menu Add-on di bagian atas. "
            "Ada riwayat sepuluh perintah terakhir yang dipulihkan otomatis, bisa dipasang sebagai PWA, "
            "dan bahkan ada easter egg hujan di terminal dengan perintah VeckHub strip strip hujan!"
        ),
    },
    {
        "id": "08-docs",
        "title": "Article & Dokumentasi",
        "narration": (
            "Semua panduan lengkap tersedia di menu Article, mulai dari mengenal mode AI, "
            "alasan bentuk terminal, kenapa bisa gratis dan tanpa login, "
            "sampai tips khusus untuk kamu yang baru pertama kali memakai VeckHub."
        ),
    },
    {
        "id": "09-cta",
        "title": "Call To Action",
        "narration": (
            "Satu terminal, berbagai tools, gratis, tanpa login, dan privasi terjaga di browser kamu. "
            "Coba sekarang di veckhub dot cc!"
        ),
    },
]


def get_audio_duration(file_path: Path) -> float:
    """Mengukur durasi file audio MP3 dalam detik menggunakan ffprobe."""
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


async def synthesize_scene(scene: dict, output_dir: Path, voice: str, rate: str, pitch: str) -> dict:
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

    print(f"[OK] {scene['id']} -> {raw_duration:.2f}s (padded: {padded_duration:.2f}s, {frames} frames)")
    return {
        "id": scene["id"],
        "title": scene["title"],
        "audioFile": f"audio/{scene['id']}.mp3",
        "audioDurationSec": round(raw_duration, 3),
        "durationSec": round(frames / FPS, 3),
        "frames": frames,
    }


async def main() -> int:
    parser = argparse.ArgumentParser(description="Generate VeckHub promo voiceover using edge-tts.")
    parser.add_argument("--voice", default=VOICE_NAME, help=f"edge-tts voice name (default: {VOICE_NAME})")
    parser.add_argument("--rate", default="+4%", help="Speaking rate, e.g. +0%%, +4%%, +10%%")
    parser.add_argument("--pitch", default="+0Hz", help="Voice pitch, e.g. +0Hz, -2Hz")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    audio_dir = repo_root / "public" / "audio"
    meta_path = repo_root / "src" / "voiceover-meta.json"
    audio_dir.mkdir(parents=True, exist_ok=True)
    meta_path.parent.mkdir(parents=True, exist_ok=True)

    print(f"Generating voiceover with {args.voice} (rate={args.rate}, pitch={args.pitch})...")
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

    meta_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nSaved metadata -> {meta_path}")
    print(f"Total duration : {total_duration_sec:.2f}s ({total_duration_sec / 60:.2f} min) / {total_frames} frames")

    if total_duration_sec > MAX_TOTAL_SECONDS:
        print(
            f"ERROR: Total video duration ({total_duration_sec:.2f}s) exceeds maximum limit of {MAX_TOTAL_SECONDS:.0f}s (3 minutes)!",
            file=sys.stderr,
        )
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
