// ===== PENGATURAN APLIKASI =====
// Biarkan apiUrl kosong: setiap klinik menghubungkan database (Google Sheet) miliknya sendiri
// lewat layar "Hubungkan database" saat aplikasi pertama kali dibuka.
// Nama, logo, warna, dll. diatur dari dalam aplikasi (menu ⋮ > Pengaturan Klinik).
window.APP_CONFIG = {
  apiUrl: '',
  kunciDb: false,                     // true + apiUrl terisi = database dikunci (tanpa layar Hubungkan database)
  nama: 'Manajemen Visit Klinik',     // nama bawaan sebelum database terhubung
  namaBaris1: 'Manajemen',
  namaBaris2: 'Visit Klinik',
  tagline: 'Homecare Akupunktur & Bekam',
  zonaWaktu: 'WIB',
  panduanUrl: '',                     // opsional: link video/PDF panduan untuk pembeli
  pusatUrl: 'https://script.google.com/macros/s/AKfycbw6b-4cpKkPs-rbgHU67-NG4EbqVqVkt32IenQoF2Zc57BqiUuON3f_GvErCuxvWa_M/exec'                        // URL Web App "Pusat SimVisit" milik penjual (catatan pemasangan pembeli)
};
