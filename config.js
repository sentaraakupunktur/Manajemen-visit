// ===== PENGATURAN APLIKASI =====
// Biarkan apiUrl kosong: setiap klinik menghubungkan database (Google Sheet) miliknya sendiri
// lewat layar "Hubungkan database" saat aplikasi pertama kali dibuka.
// Nama, logo, warna, dll. diatur dari dalam aplikasi (menu ⋮ > Pengaturan Klinik).
window.APP_CONFIG = {
  apiUrl: '',
  nama: 'Manajemen Visit Klinik',     // nama bawaan sebelum database terhubung
  namaBaris1: 'Manajemen',
  namaBaris2: 'Visit Klinik',
  tagline: 'Homecare Akupunktur & Bekam',
  zonaWaktu: 'WIB',
  panduanUrl: ''                      // opsional: link video/PDF panduan untuk pembeli
};
