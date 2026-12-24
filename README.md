# VeckHub Promo Video (Remotion 9:16 + Edge-TTS ArdiNeural)

Proyek video promosi vertikal (**1080×1920 / 9:16, 30 FPS**) untuk **VeckHub** (`https://www.veckhub.cc`) dengan AI voiceover Bahasa Indonesia menggunakan **edge-tts (`id-ID-ArdiNeural`)**.

## Struktur Proyek
- `.github/workflows/render-veckhub.yml` — Workflow GitHub Actions otomatis (install `edge-tts`, generate audio, sinkronisasi `timing.json`, render MP4 1080×1920, upload artifact).
- `scripts/generate_voice.py` — Script Python untuk membuat file MP3 per scene dengan suara `id-ID-ArdiNeural` dan mengukur durasi akurat ke `src/timing.json`.
- `src/VeckHubPromo.tsx` — Komposisi utama Remotion yang menyusun 8 scene + audio + subtitle bar.
- `src/components/` — Logo SVG VeckHub asli (`V-icon.html`), Terminal chrome (`veckhub.css`), Background neon cyan/navy, dan SubtitleBar.
- `src/scenes/` — 8 scene lengkap dari Hook hingga CTA.

## Cara Render Otomatis di GitHub Actions
1. Push seluruh isi folder ini ke repository GitHub baru (branch `main`).
2. Buka tab **Actions** → pilih **Render VeckHub Promo Video (Remotion + Edge-TTS)**.
3. Klik **Run workflow** (opsional ubah kecepatan suara `tts_rate` dan kualitas `crf`).
4. Setelah selesai, download artifact **`veckhub-promo-video-1080x1920`** yang berisi:
   - `out/veckhub-promo-9x16.mp4`
   - `public/audio/*.mp3` (per scene + `full_narration.mp3`)
   - `src/timing.json`

## Cara Jalankan Lokal
```bash
pip install edge-tts
npm install
npm run voice      # Generate audio id-ID-ArdiNeural & update src/timing.json
npm run dev        # Preview di Remotion Studio
npm run render     # Render MP4 1080x1920 ke out/veckhub-promo.mp4
```

> Catatan: Durasi total estimasi sekitar **108–125 detik** (~1:50–2:05), jauh di bawah batas maksimal 3 menit (180 detik).
