#!/usr/bin/env python3
"""
Generate AI voiceover lengkap (edge-tts id-ID-ArdiNeural) untuk
Video Tutorial Lengkap VeckHub 16:9 (1920x1080, 30fps, target 5+ menit).
"""

import asyncio
import json
import os
import subprocess
from pathlib import Path

import edge_tts

VOICE = os.environ.get("TTS_VOICE", "id-ID-ArdiNeural")
RATE = os.environ.get("TTS_RATE", "+0%")
PITCH = os.environ.get("TTS_PITCH", "+0Hz")
FPS = 30
TAIL_BUFFER_SEC = 0.65

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
TIMING_PATH = ROOT / "src" / "timing.json"

SCENES = [
    {
        "id": "chapter_01",
        "num": "01",
        "title": "Opening & Masalah Umum",
        "text": (
            "Halo semuanya, selamat datang di panduan lengkap VeckHub! "
            "Pernah nggak sih kamu merasa ribet banget karena harus membuka belasan tab browser "
            "atau menginstall banyak aplikasi berbeda hanya untuk menjalankan pekerjaan kecil sehari-hari? "
            "Belum lagi harus login, daftar akun baru, atau terganggu iklan yang bertebaran. "
            "Di video ini, kita akan bedah tuntas VeckHub dari nol sampai mahir: mulai dari definisi, "
            "antarmuka, perintah dasar, trik navigasi cepat, easter egg hujan, Mode AI, sistem Add-on, "
            "sampai arsitektur privasinya."
        ),
    },
    {
        "id": "chapter_02",
        "num": "02",
        "title": "Definisi & Arsitektur",
        "text": (
            "Pertama, apa sebenarnya VeckHub itu? VeckHub adalah terminal platform all-in-one "
            "yang menyediakan berbagai macam tools untuk semua kalangan di dalam satu aplikasi web "
            "di www dot veckhub dot cc. "
            "Kenapa bentuknya dibuat seperti terminal? Karena antarmuka terminal itu sangat ringan, "
            "bebas distraksi visual, super cepat saat dijalankan, dan tetap modern. "
            "Ditambah lagi, VeckHub sudah mendukung teknologi Progressive Web App atau PWA "
            "dengan service worker, sehingga bisa kamu pasang langsung di layar HP maupun desktop "
            "layaknya aplikasi native."
        ),
    },
    {
        "id": "chapter_03",
        "num": "03",
        "title": "Mengenal Antarmuka & Menu",
        "text": (
            "Sekarang mari kita kenali tampilan utama VeckHub. Di bagian paling atas terdapat header terminal "
            "dengan tiga titik warna khas serta deretan menu navigasi penting. "
            "Ada tombol Utama untuk kembali ke halaman utama, tombol Article yang berisi dokumentasi lengkap, "
            "tombol Tentang untuk penjelasan privasi dan tanya jawab, serta tombol Disclaimer terkait aturan penggunaan. "
            "Di sebelahnya ada menu Add-on lengkap dengan badge penanda jumlah add-on yang aktif, "
            "dan tombol ungu mode AI. Di tengah adalah layar output tempat hasil tampil, "
            "sedangkan di bawah adalah baris input dengan simbol panah kecil tempat kamu mengetik perintah."
        ),
    },
    {
        "id": "chapter_04",
        "num": "04",
        "title": "Memulai dari Nol: help & echo",
        "text": (
            "Kalau kamu benar-benar baru pertama kali datang ke VeckHub, jangan bingung. "
            "Cukup ketik perintah help lalu tekan Enter. VeckHub akan memutar tutorial interaktif "
            "beranimasi langkah demi langkah yang menjelaskan cara kerja terminal secara otomatis. "
            "Sebagai latihan pertama, ada perintah echo. Contohnya ketik echo Halo VeckHub, "
            "maka teks yang sama akan langsung muncul di bawah sebagai bukti perintah valid. "
            "Sebaliknya, kalau kamu mengetik kata yang tidak dikenal seperti halo dunia, "
            "VeckHub akan langsung memberi peringatan bahwa perintah tersebut tidak ditemukan."
        ),
    },
    {
        "id": "chapter_05",
        "num": "05",
        "title": "Daftar Tools & Format Perintah",
        "text": (
            "Untuk melihat semua tools yang tersedia di VeckHub, ketik saja perintah lalu tekan Enter. "
            "Daftar lengkap command akan langsung tampil berurutan bersama penjelasannya. "
            "Saat ingin menjalankan sebuah tool, formatnya sederhana: VeckHub spasi nama tool, "
            "atau format tiga bagian VeckHub nama tool lalu payload data yang ingin diproses. "
            "Supaya lebih cepat, kamu bisa menyingkat kata VeckHub menjadi huruf v saja. "
            "Contohnya ketik v ip, hasilnya sama persis dengan VeckHub ip. "
            "Menariknya lagi, saat kamu mengetik dua huruf awal, fitur auto-complete akan langsung membantu. "
            "Setiap tool yang berhasil dijalankan juga menyediakan tombol Share untuk menyalin tautan "
            "langsung ke perintah tersebut."
        ),
    },
    {
        "id": "chapter_06",
        "num": "06",
        "title": "Navigasi Cepat & Memori FIFO",
        "text": (
            "Agar pengalaman mengetik makin nyaman, VeckHub menyimpan riwayat perintah menggunakan sistem "
            "memori FIFO maksimal sepuluh perintah terakhir di penyimpanan lokal browser. "
            "Kamu bisa menekan tombol panah atas dan bawah pada keyboard untuk mengulang perintah sebelumnya, "
            "atau menekan tombol Escape kapan saja untuk membatalkan ketikan. "
            "Kalau memori sepuluh perintah sudah penuh dan kamu menjalankan perintah baru, "
            "log paling lama akan dihapus otomatis disertai toast notifikasi di pojok layar. "
            "Saat halaman dibuka ulang, riwayat juga dipulihkan dengan tombol coba perintah ini kembali. "
            "Dan bila layar dirasa penuh, cukup ketik clear untuk membersihkan semuanya."
        ),
    },
    {
        "id": "chapter_07",
        "num": "07",
        "title": "Easter Egg Hujan & DevTools",
        "text": (
            "Biar suasana kerja di terminal nggak terasa kaku, VeckHub punya easter egg keren! "
            "Coba ketik VeckHub strip strip hujan lalu tekan Enter. Seketika animasi hujan neon berwarna cyan "
            "akan turun langsung di dalam layar terminal kamu. "
            "Kamu bahkan bisa mengatur kecepatannya sesuai selera: tambahkan angka seperti plus dua atau tiga "
            "untuk mempercepat, kurangi dengan minus nol koma lima untuk memperlambat, "
            "atau ketik stop maupun angka nol untuk menghentikannya. "
            "Selain itu, bagi para developer yang ingin mengecek log langsung dari HP, "
            "tersedia perintah tersembunyi devtools untuk memuat panel inspeksi Eruda secara instan."
        ),
    },
    {
        "id": "chapter_08",
        "num": "08",
        "title": "Mode AI (BYOK) & Persona Kustom",
        "text": (
            "Bagaimana kalau kamu malas menghafal perintah? Tenang, klik saja tombol mode AI di header atas! "
            "VeckHub mengusung konsep Bring Your Own Key, artinya kamu bebas memakai penyedia AI pilihanmu sendiri. "
            "Tersedia empat opsi: OpenAI dengan model default gpt-4o-mini, Gemini dengan model gemini-2.5-flash, "
            "Groq dengan model llama-3.3-70b-versatile, serta BYOS atau Bring Your Own Server "
            "untuk mengirim request POST JSON ke endpoint backend milikmu sendiri. "
            "Nama model pun bebas diubah sesuai dokumentasi masing-masing provider. "
            "Semua API Key disimpan seratus persen lokal di browser tanpa pernah dikirim ke server VeckHub. "
            "Serunya lagi, ada kolom Kepribadian AI Kustom agar asisten AI bisa berbicara sesuai gaya bahasamu, "
            "misalnya santai, formal, atau ala hacker cyberpunk."
        ),
    },
    {
        "id": "chapter_09",
        "num": "09",
        "title": "Sistem Add-on & Dokumentasi Article",
        "text": (
            "Ekosistem VeckHub tidak berhenti sampai di situ. Lewat tombol Add-on di header, "
            "kamu bisa membuka dropdown khusus untuk mengelola ekstensi tambahan secara fleksibel: "
            "aktifkan add-on yang kamu butuhkan, pantau statusnya lewat badge penghitung angka hijau, "
            "atau matikan semuanya sekaligus dengan satu tombol. "
            "Jika masih ingin mendalami konsep di balik platform ini, klik tombol Article "
            "untuk membaca enam dokumentasi resmi yang tersedia: mulai dari mengenal susunan Article, "
            "penjelasan Mode AI, kenapa bentuknya terminal, alasan VeckHub bisa gratis, "
            "alasan tanpa login, hingga tips khusus bagi kamu yang tidak berasal dari dunia IT."
        ),
    },
    {
        "id": "chapter_10",
        "num": "10",
        "title": "Privasi Total, Disclaimer & Penutup",
        "text": (
            "Sebelum menutup panduan ini, mari kita bahas poin paling penting yaitu privasi dan keamanan. "
            "Seluruh pemrosesan di VeckHub dijalankan seratus persen oleh browser kamu tanpa server penyimpanan. "
            "Tim VeckHub tidak mencatat dan tidak mengetahui aktivitas, file, teks, maupun kredensial yang kamu masukkan. "
            "Jika kamu memakai layanan pihak ketiga seperti penyedia AI, koneksi berjalan langsung dari browser kamu "
            "ke layanan tersebut. Website ini juga seratus persen gratis, tanpa limit, dan tanpa login. "
            "Tetap ingat ketentuan disclaimer: gunakan VeckHub secara bijak dan patuhi hukum Indonesia—dilarang "
            "memakainya untuk spam, scam, atau phishing. "
            "Sekarang langsung saja buka www dot veckhub dot cc, ketik help, dan selamat bereksplorasi!"
        ),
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
    print(f"Generating full 16:9 tutorial voiceover ({VOICE}, rate={RATE})...")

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
                "num": scene["num"],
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
        print(f"  [OK] {scene['id']} ({scene['title']}): {audio_sec:.2f}s -> {duration_frames} frames")

    total_sec = total_frames / FPS
    concat_full_audio(mp3_files, AUDIO_DIR / "full_narration.mp3")

    timing_data = {
        "hasAudio": True,
        "voice": VOICE,
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_sec, 2),
        "scenes": timing_scenes,
    }
    TIMING_PATH.write_text(json.dumps(timing_data, indent=2, ensure_ascii=False), encoding="utf-8")
    mins = int(total_sec // 60)
    secs = int(total_sec % 60)
    print(f"\nSelesai! Total durasi: {mins}m {secs:02d}s ({total_sec:.2f}s / {total_frames} frames)")


if __name__ == "__main__":
    asyncio.run(main())
