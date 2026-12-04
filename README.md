<p align="center">
  <img src="frontend/public/logo-scoretrix.svg" alt="scoretrix" width="120">
</p>

# scoretrix

Aplikasi desktop untuk menampilkan skor lomba cerdas cermat secara real-time dengan dual-window: **Display** (layar penonton) dan **Control Panel** (layar operator).

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-41-47848F?logo=electron&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

Scoreboard lomba cerdas cermat masih sering menggunakan metode manual (papan tulis, spidol, kertas) yang rawan kesalahan input, tidak real-time, dan menyulitkan panitia saat harus mengumumkan skor secara cepat. Aplikasi digital yang ada di pasaran umumnya berbasis web, membutuhkan koneksi internet, tidak bisa dikustomisasi untuk kebutuhan lomba tertentu, dan tampilannya terlalu umum.

Aplikasi ini ditujukan untuk panitia lomba cerdas cermat di sekolah, kampus, pesantren, atau instansi yang membutuhkan scoreboard digital profesional, real-time, mudah dioperasikan, dan bisa dikustomisasi tampilannya sesuai tema acara.

scoretrix menjawab semua masalah itu dengan menghadirkan aplikasi desktop dual-window yang bekerja sepenuhnya secara lokal tanpa perlu internet. Window Display menampilkan skor di layar penonton dengan animasi real-time, sementara Control Panel digunakan operator untuk mengatur skor, timer, menampilkan soal, dan kustomisasi tampilan. Aplikasi ini mendukung manajemen tim, timer countdown dengan suara, feedback visual dan audio, soal popup (JSON/CSV), backup data, serta kustomisasi penuh yang tersimpan di database lokal.

---

## Key Features

### Operator

- **Control Panel Layout 2 Kolom**: kolom kiri **Operator** (TIM, SKOR, TIMER) selalu tampil, kolom kanan berganti antar tab **Soal**, **Tampilan**, **Histori**. Tiap kolom punya scroll sendiri.
- **Manajemen Tim**: tambah tim, hapus tim dengan konfirmasi, daftar tim tampil real-time di kedua window.
- **Skor Real-time**: tambah dan kurang skor dengan animasi pop-up (+/-) di Display. Skor tidak bisa turun di bawah nol.
- **Feedback Jawaban**: tombol BENAR dan SALAH memicu overlay hijau/merah fullscreen di Display dengan SVG centang atau X putih, plus suara benar/salah.
- **Timer Countdown**: start, pause, resume, reset, dengan suara tick tiap detik dan animasi pulse.

### Soal

- **Import soal** dari file JSON atau CSV. Tipe yang didukung: `pilihan_ganda`, `isian`, `benar_salah`, `essay`.
- **Opsi A sampai E**: kolom `option_a` sampai `option_e` opsional, opsi kosong tidak dirender.
- **Grouping tipe**: tombol **Kelompokkan Tipe** mengelompokkan soal per type, tombol **Urutan Asli** mengembalikan urutan import.
- **Popup soal di Display**: klik soal untuk menampilkan, klik lagi untuk menutup, klik soal lain untuk mengganti isi. Jawaban tidak pernah dikirim ke Display.

### Tampilan

- **Kustomisasi header**: teks, warna, font .ttf, ukuran px, offset posisi X/Y, bold atau reguler.
- **Kustomisasi teks**: warna, font, ukuran, offset, dan bold/reguler untuk header, nama tim, skor, dan timer.
- **Background**: warna solid lewat color picker atau gambar hasil upload.
- **Popup soal**: ukuran popup, ukuran font, font .ttf terpisah per elemen (badge, pertanyaan, opsi), warna teks, warna dan opacity background badge/opsi, padding serta posisi badge/opsi, border plus shadow, animasi muncul dan tutup.
- **Penyimpanan**: semua pengaturan tersimpan di database, tidak perlu setel ulang tiap sesi.

### Data

- **History aktif**: 20 aktivitas terbaru dengan timestamp lokal.
- **Reset History**: arsipkan semua baris aktif ke JSON dulu, baru mulai history baru.
- **Arsip history**: daftar arsip per reset, masing-masing bisa diexport ke CSV atau dihapus permanen setelah konfirmasi.
- **Export CSV**: history aktif atau satu arsip pilihan, UTF-8 BOM, kutip RFC 4180.
- **Save dan Load match**: backup serta restore data match ke file JSON.
- **Export PNG**: simpan tampilan Display saat itu sebagai gambar.
- **Buka lokasi data**: tombol pintas membuka folder database dan backup di file explorer.

---

## Logo

Logo aplikasi berada di `frontend/public/` dan dipakai di beberapa tempat sekaligus:

| File | Fungsi |
|---|---|
| `logo-scoretrix.svg` | Logo utama untuk header Control Panel dan header README |
| `favicon.svg` | Favicon browser |
| `favicon.ico` | Icon window Electron dan icon `.exe` hasil build |

`logo-scoretrix.svg` adalah versi bersih dari sumber SVG CorelDRAW: metadata, `DOCTYPE`, namespace `xodm`, dan gaya CDATA dibuang, matriks transform diubah menjadi `x/y/width/height` biasa, dan kanvas dipotong persegi 1:1 transparan dengan konten di tengah. `favicon.ico` dibuat dari logo yang sama pada ukuran 16, 24, 32, 48, 64, 128, dan 256 piksel.

---

## Challenges

Tantangan terbesar dalam pembuatan aplikasi ini:

1. **Dual-window architecture**: display dan control panel berjalan di dua window terpisah yang harus tetap sinkron real-time melalui IPC tanpa delay.
2. **Native SQLite di Electron**: native module `sqlite3` harus di-rebuild ulang (`@electron/rebuild`) untuk setiap versi Electron yang berbeda.
3. **Kustomisasi tampilan real-time**: gambar dan font diupload sebagai base64 dan langsung dirender tanpa restart aplikasi.
4. **Distribusi .exe portable**: satu folder portable yang bisa jalan langsung dari flashdisk tanpa instalasi.
5. **Ukuran distribusi**: file `.exe` portable berkisar 220-360 MB (tergantung versi dependency) melebihi batas 100 MB GitHub, sehingga distribusi lewat asset GitHub Release berupa file zip.

---

## Tech Choices

- **Electron 41**: platform desktop cross-platform dengan akses penuh ke file system, cocok untuk aplikasi lokal yang menyimpan data di disk.
- **React 19**: library UI deklaratif untuk antarmuka reaktif real-time antara display dan control panel.
- **Vite 8**: build tool cepat dengan Hot Module Replacement (HMR) yang mempercepat development.
- **Tailwind CSS 3**: utility-first CSS framework untuk styling cepat dan konsisten tanpa meninggalkan JSX.
- **SQLite 3 (sqlite3)**: database embedded tanpa setup server, data dalam satu file lokal, tanpa perlu internet.
- **React Router DOM 7**: routing untuk memisahkan halaman Display dan Control dalam satu aplikasi React.
- **IPC (contextBridge)**: pola komunikasi aman antara main process dan renderer process di Electron.
- **HTML5 Audio API**: playback suara feedback dan timer tick tanpa library tambahan.

---

## Screenshot

<table>
  <tr>
    <td align="center">
      <img src="screenshot/Control Panel_Pengaturan Display.png" alt="Control Panel Pengaturan Display" height="300">
      <br>
      <em>Control Panel Pengaturan Display</em>
    </td>
    <td align="center">
      <img src="screenshot/Control Panel_Pengaturan Soal + Pop Up.png" alt="Control Panel Pengaturan Soal + Pop Up" height="300">
      <br>
      <em>Control Panel Pengaturan Soal + Pop Up</em>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="screenshot/Control Panel_Pengaturan History Match.png" alt="Control Panel Pengaturan History Match" height="300">
      <br>
      <em>Control Panel Pengaturan History Match</em>
    </td>
  </tr>
</table>

---

## Struktur Repository

```
scoretrix/
├── main.js                     # Main process Electron: window, IPC, dialog
├── preload.js                  # contextBridge untuk renderer
├── database.js                 # Skema dan akses SQLite
├── history-transaction.js      # Transaksi history, arsip, dan CSV
├── tests/                      # Self-check transaksi history
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Display dan Control Panel
│   │   ├── index.css           # Styling Control Panel
│   │   └── assets/sounds/      # correct.mp3, wrong.mp3, tick.mp3
│   ├── public/                 # Logo, favicon, icons.svg
│   └── dist/                   # Hasil build Vite
├── contoh-soal/                # Contoh file soal
├── screenshot/                 # Gambar dokumentasi
└── project-context/            # PRD, arsitektur, panduan gaya, task
```

---

## Panduan Build `.exe` (Windows)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Qidil/scoretrix.git
cd scoretrix
npm install
cd frontend && npm install && cd ..
npx @electron/rebuild
```

> **Catatan:** `@electron/rebuild` diperlukan untuk mengkompilasi ulang native module `sqlite3` agar cocok dengan versi Electron.

### 2. Build Vite (Frontend)

```bash
npm run build:vite
```

Hasilnya ada di `frontend/dist/`. Langkah ini otomatis dijalankan oleh `npm run build:exe`, jadi bisa dilewati jika langsung build .exe.

### 3. Package dengan electron-packager

```bash
npm run build:exe
```

Script ini otomatis menjalankan `build:vite` terlebih dahulu, lalu mem-package Electron dan frontend ke `release/`. Proses ini menghasilkan folder `release/scoretrix-win32-x64/` dengan file `scoretrix.exe` yang bisa dijalankan langsung (portable, tanpa instalasi). Icon `.exe` diambil dari `frontend/public/favicon.ico`.

### 4. Struktur Output

```
release/
└── scoretrix-win32-x64/
    ├── scoretrix.exe                 # Main executable
    ├── resources/
    │   └── app/                      # main.js, database.js, preload.js, frontend/dist, node_modules
    ├── locales/                      # File bahasa
    ├── d3dcompiler_47.dll
    ├── ffmpeg.dll
    ├── icudtl.dat
    └── ...                           # DLL pendukung Electron
```

### Format Soal (JSON / CSV)

Soal diimport lewat tab **Soal** di Control Panel. Tipe yang didukung: `pilihan_ganda`, `isian`, `benar_salah`, `essay`. Tombol **Kelompokkan Tipe** mengelompokkan soal berdasarkan type dan tombol **Urutan Asli** mengembalikan urutan file.

**CSV** (header: `type,question,option_a,option_b,option_c,option_d,option_e`):

```csv
type,question,option_a,option_b,option_c,option_d,option_e
pilihan_ganda,"Siapakah presiden pertama Republik Indonesia?","Ir. Soekarno","Mohammad Hatta","Soeharto","Joko Widodo","B.J. Habibie"
isian,"Berapa hasil dari 8 dikali 7?",
benar_salah,"Matahari adalah planet.",
essay,"Jelaskan fungsi pembukaan UUD 1945.",
```

Kolom pilihan (`option_a` sampai `option_e`) bersifat opsional. Kolom yang kosong tidak ditampilkan; pilihan yang terisi tetap ditampilkan tanpa placeholder kosong.

Kolom `answer` (opsional) bisa ditambahkan sebagai referensi juri dan **tidak pernah dikirim ke Display**; popup hanya menampilkan soal dan opsi.

**JSON** (kunci: `soal`):

```json
{
  "soal": [
    { "type": "pilihan_ganda", "question": "...", "options": ["A", "B", "C", "D", "E"] },
    { "type": "isian", "question": "..." },
    { "type": "benar_salah", "question": "..." },
    { "type": "essay", "question": "..." }
  ]
}
```

Contoh lengkap tersedia di folder `contoh-soal/soal-contoh.csv`.

### Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `ERR_CONNECTION_REFUSED` saat dev | Vite belum siap, jalankan ulang `npm start` |
| `sqlite3` error | Jalankan `npx @electron/rebuild` |
| Window tidak muncul | Periksa DevTools di menu, cek Console untuk error |
| Database error | Hapus `score.db` di folder user data, lalu restart |

### Data User

Saat production (`.exe`), data aplikasi (database, backup, gambar) disimpan di:

- **Windows:** `C:\Users\<username>\AppData\Roaming\cerdas-cermat-scoreboard\`
- **Linux:** `~/.config/cerdas-cermat-scoreboard/`
- **macOS:** `~/Library/Application Support/cerdas-cermat-scoreboard/`

> Nama folder `cerdas-cermat-scoreboard` sengaja dipertahankan sebagai user data legacy agar data pengguna dari versi sebelumnya tetap terbaca, meski nama aplikasi dan repo sekarang `scoretrix`.
