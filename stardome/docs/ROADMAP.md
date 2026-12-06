# Roadmap & batas proyek awal (muat di kuota gratis)

## FASE 1 — "Kampung Pertama" (target proyek awal, SELESAI di sini untuk kuota gratis)
Satu pemain, offline, simpan lokal. Sudah ada di kerangka ini:
- [x] Peta kampung 40x30 tile, 6 kavling, jalan, air, pohon
- [x] Gerak (keyboard + geser layar) dan tombol AKSI
- [x] Ambil 1 kavling gratis (satu akun satu hunian)
- [x] Bangun rumah 2 level + 3 pot dekorasi
- [x] 3 tetangga NPC dengan dialog
- [x] Koin, petik bunga, hari berjalan, iuran 3 koin / 30 hari
- [x] Simpan otomatis (localStorage)
- [x] Build web (GitHub Pages) + APK debug (GitHub Actions)

Yang masih perlu dikerjakan untuk menutup Fase 1 (urut, masing-masing 1 sesi pendek):
1. `feat/visual` — ganti placeholder dengan pixel-art PNG sendiri (tile 16x16, tilesheet)
2. `feat/core` — animasi jalan 4 arah, suara, menu awal/pengaturan
3. `feat/world` — tambah dekorasi, 10–20 kavling, dialog tetangga lebih banyak
4. `feat/android` — ikon, splash, nama paket, tanda tangan rilis (AAB)
5. Uji di HP → rilis ke **Closed testing** Play Console

## FASE 2 — Multiplayer (di luar kuota gratis awal; kerjakan setelah Fase 1 rilis)
Login Google, kavling bersama antar pemain, tetangga sungguhan, iuran & reklamasi kavling 90 hari tidak aktif.
Opsi backend gratis: Supabase / Firebase (paket gratis). Tidak disentuh sebelum Fase 1 stabil.

## FASE 3 — Konten & monetisasi
Musim, event, chat, iklan/IAP (wajib patuh kebijakan Play Store).

## Aturan hemat kuota Claude
- Satu sesi = satu bagian/branch. Tempel hanya file yang relevan, bukan seluruh repo.
- Minta Claude memberi file lengkap per file yang berubah, bukan penjelasan panjang.
- Simpan keputusan desain di `docs/` supaya tidak perlu dijelaskan ulang.
