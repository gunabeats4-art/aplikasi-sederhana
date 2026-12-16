# Karsa Studio — Panduan Menjalankan & Deploy ke Hostinger Node.js

Aplikasi web Karsa Studio yang siap dijalankan secara lokal maupun di-deploy ke **Hostinger Node.js Web App** menggunakan entry file `server.js`.

## Menjalankan Secara Lokal

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan mode pengembangan (port `3000`):
   ```bash
   npm run dev
   ```
3. Uji build produksi secara lokal:
   ```bash
   npm run build
   npm start
   ```

---

## Langkah Deploy di Hostinger (Node.js Web App)

### 1. Siapkan Arsip ZIP Proyek
Kompres isi direktori proyek menjadi file `.zip` (pastikan file seperti `package.json`, `server.ts`, `index.html`, `vite.config.ts`, `tsconfig.json`, dan folder `src/` berada di root arsip ZIP).

**Jangan sertakan folder/file berikut di dalam ZIP:**
- `node_modules/`
- `.git/`
- `data/`
- `.env` (serta `.env.local` atau file `.env.*` lainnya selain `.env.example`)

Contoh perintah terminal untuk membuat ZIP yang bersih (Linux/macOS):
```bash
zip -r karsa-studio.zip . -x "node_modules/*" ".git/*" "data/*" ".env" ".env.*" "dist/*" "server.js"
```

### 2. Konfigurasi di Panel Hostinger
Pada menu **Websites → Deploy / Node.js Web App** di Hostinger hPanel:

- **Upload ZIP**: Unggah file `karsa-studio.zip` yang sudah dibuat.
- **Build Command**:
  ```
  npm run build
  ```
  Perintah ini akan membangun aset front-end ke folder `dist/` dan mengompilasi `server.ts` menjadi `server.js`.
- **Entry File**:
  ```
  server.js
  ```
  *(Jika Hostinger meminta Start Command, gunakan `npm start` yang menjalankan `NODE_ENV=production node server.js`.)*

### 3. Daftar Environment Variables
Tambahkan environment variables berikut pada pengaturan Node.js Web App di Hostinger:

| Variabel | Wajib / Opsional | Nilai / Keterangan |
| :--- | :--- | :--- |
| `NODE_ENV` | Disarankan | `production` (otomatis menjadi default saat menjalankan `npm start` atau `node server.js`). |
| `PORT` | Disediakan Hostinger | Port yang ditetapkan oleh Hostinger (jika tidak diisi, server menggunakan port `3000`). |
| `APP_URL` | Opsional | URL publik situs Anda, misalnya `https://domainanda.com`. |
| `GEMINI_API_KEY` | Opsional | Kunci API Gemini; hanya diperlukan jika Anda mengaktifkan fitur AI di masa mendatang. |

### 4. Verifikasi Setelah Deploy
Setelah proses build selesai dan aplikasi dijalankan, buka domain Anda. Untuk memastikan server Express berjalan normal, Anda juga dapat mengakses endpoint `/api/health` yang akan mengembalikan `{"status":"ok"}`.
