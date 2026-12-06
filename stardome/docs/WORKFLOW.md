# Alur update lewat branch

Branch: `main` (stabil, tayang di web) ← `develop` (gabungan, bangun APK) ← `feat/visual`, `feat/core`, `feat/world`, `feat/android`.

## Membuat branch sekali saja
```bash
git checkout -b develop && git push -u origin develop
for b in visual core world android; do git checkout -b feat/$b develop && git push -u origin feat/$b; done
```

## Setiap update dari Claude
```bash
git checkout feat/visual            # pilih branch sesuai bagian
# salin/timpa file dari Claude ke folder yang sama
npm run build                       # pastikan lolos
git add -A && git commit -m "visual: tile rumput baru"
git push
```
Lalu di GitHub: buka Pull Request `feat/visual` → `develop`. CI otomatis mengecek build. Jika sudah oke, Merge.
Saat `develop` stabil: Pull Request `develop` → `main`.

## Mengambil APK
GitHub → tab **Actions** → **Android APK** → run terbaru → **Artifacts** → `stardome-debug-apk`.

## Prompt ke Claude (contoh)
"Branch feat/core. Berikut isi `src/scenes/Village.ts`. Tambahkan animasi jalan 4 arah. Beri file lengkap yang berubah saja."
