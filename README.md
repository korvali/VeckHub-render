# VeckHub Remotion Promo Video (9:16)

Proyek video promosi vertikal **9:16** (`1080x1920`, `30 fps`, durasi otomatis menyesuaikan voiceover dan dibatasi maksimal **3 menit**) untuk **VeckHub** (`https://www.veckhub.cc/`), lengkap dengan:

- **AI Voiceover** menggunakan `edge-tts` (`id-ID-ArdiNeural`) yang otomatis mengukur durasi tiap scene via `ffprobe` dan menyinkronkan frame Remotion.
- **Desain & Branding Asli VeckHub** (logo SVG `V-icon`, warna `#02040a` / `#0b1329` / `#22d3ee` / `#4ade80` / `#a855f7`, mockup terminal, dan efek hujan `VeckHub --hujan`).
- **GitHub Actions Workflow** (`.github/workflows/render-veckhub.yml`) untuk render video MP4 secara otomatis di cloud dan mengunggah hasilnya sebagai Artifact.

## Struktur Proyek

- `.github/workflows/render-veckhub.yml` — Workflow render GitHub Actions.
- `scripts/generate-voice.py` — Script generator suara `edge-tts` (`id-ID-ArdiNeural`) + sinkronisasi durasi `src/voiceover-meta.json`.
- `src/scenes/` — 9 scene animasi Remotion (Hook, Definisi, Mengapa VeckHub, Privasi Lokal, Mode AI, Terminal UX, Add-on & Easter Egg, Article/Dokumentasi, CTA).
- `public/veckhub-logo.svg` — Logo vektor asli VeckHub.

## Cara Render di GitHub Actions

1. Ekstrak file ZIP ini dan push seluruh isinya ke repository GitHub baru (pastikan folder `.github/workflows/render-veckhub.yml` ikut ter-upload).
2. Buka tab **Actions** → pilih **Render VeckHub Promo Video (9:16)**.
3. Klik **Run workflow** (opsional: ubah `rate`, `pitch`, atau `crf`).
4. Setelah selesai, unduh file **`veckhub-promo-9x16-video`** di bagian **Artifacts** (berisi `out/veckhub-promo-9x16.mp4`, file MP3 voiceover, dan `voiceover-meta.json`).

## Cara Jalankan Lokal (Opsional)

```bash
pip install -r requirements.txt
python3 scripts/generate-voice.py --voice id-ID-ArdiNeural --rate "+4%"
npm install
npm start       # Preview di Remotion Studio
npm run build   # Render MP4 ke out/veckhub-promo.mp4
```
