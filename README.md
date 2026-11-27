# Karcis Layar - Katalog Film Pilihan

Website katalog film pribadi bergaya karcis bioskop jadul. Pengunjung bisa mencari, menyaring, mengurutkan, dan menyimpan film ke daftar tonton, atau menyerahkan pilihan ke tombol acak.

Final Project Study Club Web Basic, KSM Veterantech UPNVJ 2026.

## Fitur

- **Katalog 12 film** dengan poster, genre, negara, durasi, dan skor.
- **Pencarian** berdasarkan judul atau negara, hasil berubah saat mengetik.
- **Filter genre** lewat tombol chip dan **pengurutan** (skor, tahun, judul A-Z).
- **Daftar tonton (watchlist)** dengan badge jumlah di navbar, tersimpan otomatis di `localStorage`.
- **Detail film** dalam jendela dialog (`<dialog>`) dan tombol **Acak film**.
- **Mode "Jam Malam"** (night mode) yang ingat pilihan pengunjung.
- **Menu hamburger** untuk tampilan mobile dan penanda menu aktif saat scroll.
- **Halaman profil** dengan kartu yang bisa dibalik dan **Kotak Saran** (form dengan validasi).

## Teknologi

HTML5 semantik, CSS (responsif untuk mobile, tablet, desktop), dan JavaScript murni (DOM). Tanpa framework.

## Struktur File

```
Ammar Mustaqim_Final Project/
├── index.html     # halaman utama: beranda, katalog, watchlist
├── profile.html   # halaman profil dan kotak saran
├── style.css      # seluruh tampilan
├── script.js      # interaktivitas (DOM)
└── img/           # poster film dan foto profil
```

## Cara Menjalankan

1. Download atau clone repo ini.
2. Buka `index.html` di browser (atau gunakan Live Server di VS Code).

## Dibuat oleh

Ammar Mustaqim, D3 Sistem Informasi, UPN "Veteran" Jakarta.
