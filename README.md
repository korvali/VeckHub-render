# VeckHub — Remotion Video Project (16:9 · 1080p · edge-tts `id-ID-ArdiNeural`)

Proyek video Remotion lengkap yang menjelaskan **apa itu VeckHub**, **mengapa harus berbentuk terminal**, **keunggulan**, **arsitektur privasi client-side**, **cara memakai dari pemula hingga mahir**, **Mode AI (OpenAI, Gemini, Groq, BYOS + Persona)**, **Add-on & PWA**, **Easter egg `--hujan`**, **6 Article resmi**, hingga **Disclaimer & Hukum Indonesia**.

## Spesifikasi
- **Resolusi**: `1920x1080` (16:9 Full HD)
- **FPS**: `30`
- **Voice AI**: `edge-tts` (`id-ID-ArdiNeural`)
- **Durasi**: Otomatis mengikuti durasi audio `edge-tts` (naskah ±1.130 kata → estimasi ±7,5–9 menit, jauh di atas minimal 5 menit)
- **Subtitle**: Tersinkronisasi otomatis per kata (`WordBoundary`) ke `src/data/timeline.json` (highlight karaoke) dan diekspor juga ke `public/subtitles/veckhub.srt`
- **CI/CD Render**: `.github/workflows/render-video.yml`

## Struktur Proyek
```text
veckhub-remotion/
├── .github/workflows/render-video.yml  # GitHub Actions: TTS + Render 1080p MP4
├── public/
│   ├── audio/                          # Hasil generate MP3 id-ID-ArdiNeural
│   └── subtitles/veckhub.srt           # File subtitle SRT tersinkronisasi penuh
├── scripts/
│   ├── narration_script.json           # Naskah 12 scene bahasa Indonesia
│   ├── generate_tts.py                 # Generator edge-tts + WordBoundary sync
│   └── build_default_timeline.py       # Timeline estimasi untuk preview cepat
└── src/
    ├── components/                     # Logo SVG asli, TerminalWindow, Backdrop, ChromeBar, SubtitleOverlay
    ├── data/timeline.json              # Data durasi & cue subtitle per scene
    ├── scenes/                         # 12 scene beranimasi penuh
    ├── MainVideo.tsx
    ├── Root.tsx
    ├── theme.ts
    └── types.ts
```

## Cara Render di GitHub Actions (Direkomendasikan)
1. Upload/extract seluruh isi folder ini ke repositori GitHub baru.
2. Pastikan file `.github/workflows/render-video.yml` ada di repositori.
3. Buka tab **Actions** → pilih **Render VeckHub Remotion Video** → klik **Run workflow**.
4. Kamu bisa mengatur input `voice` (default `id-ID-ArdiNeural`), `rate` (default `+0%`), `crf` (default `18`), dan `concurrency` (default `2`).
5. Setelah selesai, unduh artifact **`veckhub-remotion-video-1080p`** berisi:
   - `out/veckhub-tutorial.mp4`
   - `public/subtitles/veckhub.srt`
   - `src/data/timeline.json`

## Cara Jalankan Secara Lokal
```bash
# 1. Install dependensi Python & generate audio AI + subtitle exact
pip install edge-tts mutagen
python scripts/generate_tts.py --voice id-ID-ArdiNeural --rate +0% --fps 30

# 2. Install dependensi Node.js
npm install --legacy-peer-deps

# 3. Preview di Remotion Studio
npm run studio

# 4. Render MP4 1080p
npm run render
```

> Catatan: `src/data/timeline.json` sudah terisi estimasi awal (`hasAudio: false`) agar proyek langsung bisa dibuka & dicek di Remotion Studio. Begitu `python scripts/generate_tts.py` dijalankan (baik lokal maupun otomatis di GitHub Actions), file tersebut langsung diperbarui dengan durasi audio `id-ID-ArdiNeural` asli dan `hasAudio: true`.
