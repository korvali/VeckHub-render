# Video Remotion: Cara Memakai VeckHub bagi Pemula

Proyek Remotion berbasis **HTML/CSS/JS** berasio **9:16 (720×1280, 30fps)** dengan:
- **2 karakter stickman standar 2-Bone IK** (`Bima` & `Raka`) yang diadaptasi dari engine `arc2.js`
- **Gerakan natural**: pernapasan, weight-shift, kedipan mata, lip-sync, syal dinamis, serta transisi pose halus
- **Elemen visual VeckHub** di bagian atas layar (logo asli `V-icon.html`, mini terminal, perintah `help`, `echo`, `perintah`, `VeckHub ip`, `v ip`, `Escape`, `clear`, `Add-on`, `mode AI`, dan easter egg `VeckHub --hujan`)
- **AI Voiceover `edge-tts` (`id-ID-ArdiNeural`)** dengan pitch & rate berbeda untuk membedakan suara Bima dan Raka
- **Subtitle sinkron otomatis** per kata mengikuti durasi asli setiap file MP3 dari `edge-tts`
- **GitHub Actions (`.github/workflows/render-veckhub.yml`)** untuk generate audio & render MP4 otomatis di cloud

## Struktur File
```
├── .github/workflows/render-veckhub.yml   # Workflow render otomatis di GitHub Actions
├── scripts/generate_tts.py                # Generator AI voice edge-tts id-ID-ArdiNeural + sync timeline
├── src/
│   ├── index.js                           # Entry point Remotion
│   ├── Root.jsx                           # Registrasi komposisi 720x1280 @ 30fps
│   ├── VeckHubVideo.jsx                   # Komposisi utama (Canvas IK + UI atas + Audio + Subtitle)
│   ├── ikEngine.js                        # Engine 2-Bone IK & gesture natural (adaptasi arc2.js)
│   ├── scenes.jsx                         # Elemen UI menarik di bagian atas layar
│   ├── styles.css                         # Desain tema terminal gelap VeckHub
│   ├── dialogue.json                      # Sumber naskah tanya jawab & konfigurasi voice
│   └── timeline.json                      # Hasil sinkronisasi durasi asli edge-tts (otomatis di-update)
├── package.json
└── remotion.config.js
```

## Cara Render via GitHub Actions (Tanpa PC Kuat)
1. Ekstrak semua file di dalam `.zip` ini ke repositori GitHub baru (pastikan folder `.github/workflows/render-veckhub.yml` ikut ter-push).
2. Buka tab **Actions** → pilih **Render VeckHub Remotion Video (9:16 720p)** → klik **Run workflow** (atau otomatis jalan setiap push ke `main`/`master`).
3. Setelah selesai, unduh hasil `veckhub-tutorial-720p.mp4` dan `narration.mp3` pada bagian **Artifacts**.

## Cara Preview / Render Lokal
```bash
npm install
pip install edge-tts
npm run tts      # buat public/audio/narration.mp3 & sinkronkan src/timeline.json
npm start        # preview di Remotion Studio
npm run render   # render ke out/veckhub-tutorial-720p.mp4
```

## Ubah Naskah / Suara
Edit saja `src/dialogue.json`. Setiap kali `scripts/generate_tts.py` dijalankan (lokal maupun di GitHub Actions), durasi video dan subtitle otomatis menyesuaikan panjang suara `id-ID-ArdiNeural`.
