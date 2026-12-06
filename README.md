# Portofolio — Agung Purwanto (Analog Contact Sheet 35mm Edition)

Website portofolio pribadi dosen (*Lecturer*) dan perekayasa sistem informasi, dipadukan dengan kurasi hobi *Toys Enthusiast* (diecast 1:64, Gunpla Real Grade, dan fotografi makro).

Mengadopsi gaya **Analog Contact Sheet (35mm Photo Zine)** yang tenang dan *photo-first*:
- **Tipografi**: Editorial Serif (*Source Serif 4*), Humanist Sans (*Public Sans*), dan Technical Monospace (*JetBrains Mono*).
- **Palet Warna**: Kertas foto *off-white* (`#F7F6F2`), tinta karbon (`#141413`), aksen merah *safelight* (`#991B1B`), lengkap dengan *Darkroom Mode* (`#121211`).
- **Komponen**: Masthead satu baris, Hero split asimetris + Portrait Proof Plate (`00A`) dengan toggle **Silver B&W / Warna asli**, **Contact Sheet** (`01A`–`06A`+) dengan filter `<select>` dropdown, ledger Pendidikan Formal & Perkakas Meja Kerja, serta Kontak Kolaborasi.
- **Keandalan**: Tombol salin email dengan pengaman non-HTTPS/LAN fallback, loader DOM aman untuk `gallery.json`, dan tema terang/gelap berbasis `localStorage`.
- **Stack**: Zero-dependency (Pure HTML5 + Modern CSS + Vanilla JS), 100% statis untuk **GitHub Pages** dan **Vercel**.

---

## Struktur Berkas

```
.
├── index.html       # Struktur semantik Analog Contact Sheet 35mm
├── style.css        # Token tema terang/gelap, grid 4px, dan responsivitas
├── script.js        # Filter dropdown, loader gallery.json, Silver B&W, tema, salin email
├── gallery.json     # Data statis kurasi koleksi diecast & Gunpla
├── assets/          # Foto profil dan direktori assets/gallery/ untuk foto koleksi
├── vercel.json      # Header keamanan dan clean URLs untuk Vercel
└── README.md        # Dokumentasi teknis
```

---

## Menjalankan Lokal

```bash
python3 -m http.server 3008
# Buka http://localhost:3008
```

---

## Tag Pengaman Versi Sebelumnya

- `dmg-01-final`: Versi penuh **Retro Game Boy DMG-01** (`c68959c`) sebelum beralih ke Analog Contact Sheet 35mm.
- `setting-awal`: Snapshot awal sebelum eksperimen konsol retro (`03fb7bf`).
