# Manajemen Visit Klinik – Panduan Pemasangan

Aplikasi ini terpisah dari aplikasi Sentara: punya spreadsheet sendiri, Apps Script sendiri, dan repo GitHub sendiri (Manajemen-visit). Data Sentara tidak tersentuh.

## Isi
- `index.html, app.js, style.css, config.js, sw.js, manifest.webmanifest, logo.png, icons/, tcm-*.jpg` → diunggah ke GitHub
- `backend/` → **jangan** diunggah ke GitHub. Isinya ditempel ke Apps Script: Code.gs, Tahap2.gs, Tahap3.gs, Tahap4.gs, Tahap5.gs, Tahap6.gs

## Langkah 1 – Backend (Google Sheets + Apps Script)
1. Buat Google Sheet **baru** (bukan sheet Sentara). Beri nama, misalnya "Database Klinik".
2. Extensions > Apps Script. Buat 6 file dan tempel isinya: Code.gs, Tahap2.gs, Tahap3.gs, Tahap4.gs, Tahap5.gs, Tahap6.gs.
3. Di **Code.gs** bagian `CFG`, cukup ubah `ADMIN_PASSWORD_AWAL` (password admin pertama). Boleh juga `NAMA_KLINIK` (nama folder di Drive).
   Nama klinik, logo, warna, WA, dan alamat titik berangkat diatur nanti dari dalam aplikasi.
4. Jalankan fungsi berikut satu per satu dari editor (pilih nama fungsi > Run), izinkan akses bila diminta:
   `setup` → `T2_setup` → `T3_setup` → `T4_setupBackup` → `T5_setup` → `T6_setup`
5. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Salin URL yang berakhiran `/exec`.

## Langkah 2 – Tampilan (GitHub Pages)
1. Buka `config.js`, isi `apiUrl` dengan URL dari langkah 1.5. Hanya ini yang perlu diedit.
2. (Opsional) ganti `icons/` dengan logo klinik untuk ikon aplikasi di HP.
3. Unggah semua file (kecuali folder `backend`) ke repo **Manajemen-visit**.
4. Settings > Pages > Branch `main` > Save. Alamat aplikasinya: `https://sentaraakupunktur.github.io/Manajemen-visit/`
5. Untuk APK: masukkan alamat itu ke PWABuilder seperti biasa.

## Langkah 3 – Atur klinik & coba
1. Login sebagai admin > menu ⋮ > **Pengaturan Klinik**: isi nama, logo, warna, WhatsApp klinik, alamat titik berangkat.
2. Di jendela yang sama, tekan **Isi data contoh** untuk mencoba semua fitur. Hapus lagi dengan **Hapus data contoh** sebelum dipakai sungguhan.

## Fitur baru
**Paket B – Klinis** (formulir Tindakan)
- Bagian 10: skala nyeri 0–10 sebelum & sesudah terapi
- Bagian 11: body chart depan/belakang (merah = area nyeri, biru = titik)
- Bagian 12: persetujuan tindakan + tanda tangan di layar (disimpan di Drive)
- Detail Pasien > tab **Progres Nyeri**: grafik & persentase perbaikan

**Paket A – Operasional homecare**
- Bagian 13 formulir Tindakan: pilih **terapis** & isi **bahan terpakai** → stok berkurang otomatis (dikembalikan bila tindakan dihapus)
- Menu **Stok Alat**: daftar bahan, peringatan "Perlu dibeli", barang masuk/koreksi, riwayat
- Menu **Komisi Terapis** (admin): visit selesai, pendapatan & komisi per terapis per bulan; atur komisi persen atau nominal per visit
- **Jadwal**: tombol Rute per pasien dan "Rute semua visit" hari itu (urut jam) di Google Maps
- **Detail Pasien**: Buka di Maps & Hitung jarak → jarak km, waktu tempuh, dan tarif transport yang cocok
  (nama tarif harus berformat seperti "Transport 0-7 km", "Transport 8-15 km", "Transport >15 km")

**Paket C – Pasien & promosi**
- **Booking online**: pasien membuka link `…/Manajemen-visit/#booking` (tanpa login), isi data & pilih jadwal. Masuk ke menu **Booking Masuk** (ada angka merah di menu). Terima → pasien & jadwal dibuat otomatis + pesan konfirmasi WA. Tolak → kirim pemberitahuan WA.
- **Follow-up Pasien**: daftar pasien yang lebih dari 30/60/90 hari tidak terapi dan belum punya jadwal, dengan pesan sapaan WA siap kirim
- **Twibbon Story** (Detail Rekam Medis > Buat Twibbon Story): template Treatment dan Testimoni ukuran story 1080×1920, memakai logo & warna klinik

**Paket D – Siap dijual**
- Menu ⋮ > **Pengaturan Klinik** (admin): nama, logo, warna, WA, alamat, buka/tutup booking — tanpa edit kode
- Data contoh satu klik untuk demo
- Panduan ini

## Catatan
- Pengingat WA H-1 sudah ada sejak versi sebelumnya (Jadwal > Pengingat).
- Penyimpanan login & cache aplikasi ini berbeda dari Sentara, jadi keduanya aman dipasang di HP yang sama.
- Contoh daftar layanan & harga di Tahap2.gs bisa diubah dari menu Layanan & Paket setelah aplikasi jalan.
