#!/usr/bin/env python3
"""
Generate AI voiceover untuk video promosi VeckHub menggunakan edge-tts
Suara: id-ID-ArdiNeural (Bahasa Indonesia, pria, natural)

Output:
  - public/audio/scene_01.mp3 ... scene_08.mp3
  - public/audio/full_narration.mp3 (gabungan seluruh scene)
  - src/timing.json (durasi akurat per scene untuk sinkronisasi Remotion)
"""

import asyncio
import json
import os
import subprocess
from pathlib import Path

import edge_tts

VOICE = os.environ.get("TTS_VOICE", "id-ID-ArdiNeural")
RATE = os.environ.get("TTS_RATE", "+4%")
PITCH = os.environ.get("TTS_PITCH", "+0Hz")
FPS = 30
MAX_TOTAL_SECONDS = 180  # Batas maksimal durasi video: 3 menit
TAIL_BUFFER_SEC = 0.55   # Jeda napas setelah kalimat berakhir sebelum ganti scene

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
TIMING_PATH = ROOT / "src" / "timing.json"

SCENES = [
    {
        "id": "scene_01",
        "title": "Intro",
        "text": (
            "Capek gonta-ganti puluhan tab browser dan aplikasi cuma buat satu kerjaan kecil? "
            "Saatnya kenalan sama VeckHub!"
        ),
    },
    {
        "id": "scene_02",
        "title": "Definisi VeckHub",
        "text": (
            "VeckHub adalah terminal platform all-in-one yang menyediakan berbagai macam tools "
            "untuk semua kalangan, cukup di dalam satu aplikasi web di veckhub dot cc. "
            "Ringan, modern, dan bisa langsung dipakai dari browser apa pun."
        ),
    },
    {
        "id": "scene_03",
        "title": "Mengapa Harus VeckHub",
        "text": (
            "Kenapa harus VeckHub? Pertama, seratus persen gratis, tanpa biaya tersembunyi, "
            "dan tanpa limit pemakaian. Kedua, nggak perlu login atau bikin akun. "
            "Buka website, langsung jalan. Cocok buat developer, pelajar, sampai pengguna umum."
        ),
    },
    {
        "id": "scene_04",
        "title": "Privasi Total",
        "text": (
            "Soal privasi, semua pemrosesan dijalankan langsung di browser kamu tanpa server penyimpanan VeckHub. "
            "Tim VeckHub tidak menyimpan, tidak mencatat, dan tidak tahu file, teks, maupun API Key kamu. "
            "Kredensial tersimpan seratus persen lokal di perangkatmu."
        ),
    },
    {
        "id": "scene_05",
        "title": "Terminal Cepat & Interaktif",
        "text": (
            "Antarmuka terminalnya super cepat dan ramah pemula. "
            "Cukup ketik help untuk tutorial interaktif, atau perintah untuk melihat semua tools. "
            "Pakai singkatan huruf v, navigasi riwayat dengan tombol panah, "
            "bahkan ada efek hujan lewat perintah VeckHub strip strip hujan."
        ),
    },
    {
        "id": "scene_06",
        "title": "Mode AI BYOK",
        "text": (
            "Nggak hafal perintah? Aktifkan Mode AI! "
            "VeckHub mendukung OpenAI, Gemini, Groq, sampai server pribadi BYOS dengan API Key milikmu sendiri. "
            "Kamu bahkan bisa mengatur kepribadian AI kustom sesuai gaya bahasamu."
        ),
    },
    {
        "id": "scene_07",
        "title": "Add-on, Article & PWA",
        "text": (
            "Bukan cuma itu. Tersedia sistem Add-on fleksibel yang bisa diaktifkan kapan saja, "
            "dokumentasi Article lengkap untuk pemula hingga non-IT, "
            "dan dukungan PWA agar VeckHub bisa dipasang seperti aplikasi di HP maupun desktop."
        ),
    },
    {
        "id": "scene_08",
        "title": "Outro & CTA",
        "text": (
            "Satu terminal, segudang tools, gratis, tanpa login, dan privasi terjaga. "
            "Kunjungi sekarang di www dot veckhub dot cc, ketik help, dan rasakan sendiri bedanya!"
        ),
    },
]


def get_mp3_duration_seconds(path: Path) -> float:
    """Ambil durasi MP3 akurat memakai ffprobe."""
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
    communicate = edge_tts.Communicate(
        text=scene["text"],
        voice=VOICE,
        rate=RATE,
        pitch=PITCH,
    )
    await communicate.save(str(out_path))
    return out_path


def concat_full_audio(mp3_files: list[Path], output_path: Path) -> None:
    list_file = AUDIO_DIR / "_concat_list.txt"
    lines = [f"file '{p.name}'" for p in mp3_files]
    list_file.write_text("\n".join(lines), encoding="utf-8")

    cmd = [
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
    ]
    subprocess.run(cmd, capture_output=True, text=True, check=True)
    list_file.unlink(missing_ok=True)


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Generating AI voiceover with {VOICE} (rate={RATE}, pitch={PITCH})...")

    timing_scenes = []
    mp3_files = []
    total_frames = 0

    for scene in SCENES:
        out_path = await synthesize_scene(scene)
        mp3_files.append(out_path)
        audio_sec = get_mp3_duration_seconds(out_path)
        # Tambahkan jeda napas halus di akhir tiap scene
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
        print(f"  [OK] {scene['id']}: {audio_sec:.2f}s audio -> {duration_frames} frames ({scene_sec:.2f}s)")

    total_sec = total_frames / FPS
    if total_sec > MAX_TOTAL_SECONDS:
        raise RuntimeError(
            f"Durasi total {total_sec:.2f}s melebihi batas maksimal {MAX_TOTAL_SECONDS}s (3 menit)!"
        )

    full_audio = AUDIO_DIR / "full_narration.mp3"
    concat_full_audio(mp3_files, full_audio)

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
    print(f"\nSelesai! Total durasi: {total_sec:.2f}s ({total_frames} frames).")
    print(f"Timing disimpan ke: {TIMING_PATH}")
    print(f"Audio gabungan disimpan ke: {full_audio}")


if __name__ == "__main__":
    asyncio.run(main())
