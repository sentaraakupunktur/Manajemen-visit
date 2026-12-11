# Manajemen Visit Klinik – Panduan

## A. Untuk pembeli (dikirim lewat Lynk)
1. Buka link **Buat salinan Google Sheet** dari pembelian, tekan "Buat salinan".
2. Di Sheet salinan: tunggu menu **Klinik** muncul (±10 detik), pilih **1. Setup awal**, izinkan akses, lalu buat password admin.
3. Menu **Klinik > 2. Cara deploy Web App**, ikuti langkahnya (Execute as: Me, Who has access: Anyone), salin URL berakhiran `/exec`.
4. Buka aplikasi (APK atau link aplikasi), tempel URL di layar **Hubungkan database**, lalu login dengan username `admin`.
5. Menu ⋮ > **Pengaturan Klinik**: isi nama, logo, warna, WhatsApp, alamat titik berangkat.

## B. Untuk penjual
- Repo Manajemen-visit = satu aplikasi untuk semua pembeli. Di `config.js`, `apiUrl` dibiarkan kosong.
- Buat **Sheet template**: Google Sheet baru yang kosong, tempel 6 file dari folder `backend` ke Apps Script-nya, simpan, jangan jalankan setup. Link untuk pembeli: `https://docs.google.com/spreadsheets/d/ID_SHEET/copy`
- Link booking pasien diambil dari menu Booking Masuk > Salin link booking (sudah berisi alamat database klinik tersebut).
- Update tampilan cukup push ke repo; semua pembeli ikut ter-update. Perubahan file .gs harus ditempel pembeli ke salinan Sheet masing-masing.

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
