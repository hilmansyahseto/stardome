# Stardome

Game kampung santai (pilih kavling, bangun rumah, kenal tetangga) dengan tampilan pixel-art ala Stardew Valley.
Teknologi: **Phaser 3 + TypeScript + Vite**, dibungkus **Capacitor** untuk Android / Play Store. Semua gratis.

## Jalankan
```bash
npm install
npm run dev        # buka alamat yang muncul di browser
npm run build      # cek build produksi
```

## Pembagian bagian (satu folder = satu bagian)
| Bagian | Folder | Branch |
|---|---|---|
| Visual (gambar, palet, animasi) | `src/visual`, `public/assets` | `feat/visual` |
| Program utama (scene, gerak, aksi) | `src/scenes`, `src/core` | `feat/core` |
| Data dunia (peta, kavling, NPC, harga) | `src/data` | `feat/world` |
| Android / Play Store | `capacitor.config.json`, `android/` | `feat/android` |
| Backend multiplayer (tahap 2) | `src/net` (belum ada) | `feat/backend` |

Alur kerja lengkap: `docs/WORKFLOW.md`. Batas proyek awal: `docs/ROADMAP.md`.

> Gunakan nama, cerita, dan aset sendiri. Jangan menyalin aset/kode Kampung Sebelah maupun Stardew Valley.
