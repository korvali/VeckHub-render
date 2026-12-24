# VeckHub — Remotion Promotional Video Project

Proyek video promosi **VeckHub** (`https://www.veckhub.cc/`) berbasis **Remotion**, lengkap dengan generator suara AI **edge-tts (`id-ID-ArdiNeural`)**, **subtitle kata-per-kata tersinkronisasi**, serta workflow **GitHub Actions** untuk render otomatis ke MP4 **1920×1080 (16:9, 30fps, durasi minimal 5+ menit)**.

## Spesifikasi Video
- **Resolusi**: 1920×1080 (Full HD 1080p)
- **Rasio**: 16:9
- **Frame Rate**: 30 fps
- **Durasi**: Minimal 5 menit (otomatis disesuaikan dengan durasi asli AI voice; target ~5m 30s – 6m 25s dengan batas minimum `minDurationSec: 310`)
- **AI Voice**: `edge-tts` — **`id-ID-ArdiNeural`** (Bahasa Indonesia natural)
- **Subtitle**: Otomatis dari `WordBoundary` asli `edge-tts` → disimpan di `src/data/timeline.json` (highlight kata per kata di layar) & `public/subtitles/veckhub-promo.srt`

## Daftar 12 Scene
1. **Intro & Hook** — Kekacauan tab browser → reveal logo VeckHub
2. **Definisi VeckHub** — Terminal platform dalam 1 aplikasi web
3. **Mengapa Harus VeckHub?** — Perbandingan Web Tools Biasa vs VeckHub
4. **Arsitektur Privasi** — 100% Client-Side tanpa server penyimpanan
5. **Bebas Akses** — 100% gratis, tanpa login, tanpa limit
6. **Antarmuka Terminal** — Simulasi `help`, `echo`, `perintah`, kode warna status
7. **Produktivitas** — Singkatan `v`, autocomplete, memori FIFO 10 log + toast, Share link
8. **Mode AI Multi-Provider** — OpenAI (`gpt-4o-mini`), Gemini (`gemini-2.5-flash`), Groq (`llama-3.3-70b-versatile`), BYOS & Custom Persona
9. **Sistem Add-on Modular** — Dropdown interaktif, badge aktif, refresh, hentikan semua
10. **Dokumentasi Article** — 6 panduan resmi termasuk tips non-IT
11. **PWA, Easter Egg Hujan & Legal** — Animasi `VeckHub --hujan +2`, transisi Korvali, Disclaimer 4 poin
12. **Penutup & CTA** — `https://www.veckhub.cc/`

## Cara Render Otomatis di GitHub Actions
1. Ekstrak seluruh isi proyek ini ke repository GitHub baru (pastikan folder `.github/workflows/render-veckhub-video.yml` ikut ter-push).
2. Buka tab **Actions** → pilih workflow **Render VeckHub Promo Video (Remotion + Edge-TTS)**.
3. Klik **Run workflow** (kamu bisa mengubah `voice`, `rate`, atau `crf` bila perlu).
4. Setelah selesai, unduh artifact:
   - `veckhub-promo-video-1080p` → berisi `out/veckhub-promo.mp4`
   - `veckhub-audio-and-subtitles` → berisi file MP3 per scene, `veckhub-promo.srt`, dan `timeline.json`

## Cara Jalankan di Lokal
```bash
# 1. Install FFmpeg & Python edge-tts
pip install edge-tts

# 2. Generate AI voice & sinkronisasi subtitle/durasi
python3 scripts/generate_voice.py

# 3. Install dependency Remotion
npm install

# 4. Preview interaktif di Remotion Studio
npm start

# 5. Render video MP4 1080p
npm run build
```

## Ubah Naskah atau Kecepatan Bicara
Edit file `src/data/script.json`:
- `voice`: default `id-ID-ArdiNeural`
- `rate`: default `-4%` (ubah ke `+0%` atau `-8%` sesuai selera)
- `scenes[].narration`: ubah teks narasi sesuai kebutuhan
