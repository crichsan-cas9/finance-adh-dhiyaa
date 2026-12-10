# Adh-Dhiyaa Finance — konfigurasi URL Apps Script manual

Frontend ini menyediakan pengaturan URL Google Apps Script langsung dari menu **Pengaturan**.

## Cara menggunakan
1. Deploy folder proyek ini ke Vercel (atau push seluruh isi folder ke repository GitHub yang terhubung ke Vercel).
2. Buka aplikasi, masuk ke menu **Pengaturan**.
3. Pada bagian **Koneksi Database**, tempel URL Web App Google Apps Script yang berakhiran `/exec`.
4. Klik **Simpan & Tes Koneksi**.
5. Jika status API terhubung, muat ulang halaman bila diperlukan.

## Catatan
- Tidak perlu memasukkan Spreadsheet ID.
- URL disimpan di `localStorage` browser/perangkat yang digunakan. Jika membuka aplikasi dari browser atau perangkat lain, URL perlu dimasukkan sekali lagi di perangkat tersebut.
- URL dari environment variable `VITE_GAS_WEB_APP_URL` tetap dapat menjadi nilai awal jika belum ada URL yang tersimpan di browser.
- Pastikan deployment Apps Script dapat diakses sesuai kebutuhan aplikasi dan memiliki izin ke spreadsheet melalui akun pemilik/eksekusi script.
