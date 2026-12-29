# Simple Arisan

Aplikasi web manajemen arisan sederhana berbasis React + Vite yang terintegrasi dengan REST API (`GET` dan `POST`), menangani empat keadaan data (*memuat*, *berhasil*, *kosong*, dan *galat*), serta responsif di layar ponsel hingga desktop.

## Tautan Proyek

- **Repository GitHub:** https://github.com/jabbarazkiyanet-lgtm/simple-arisan
- **Demo (Vercel/Netlify):** https://simple-arisan-bcpb.vercel.app/

## Fitur Utama

- Mengambil daftar peserta arisan dari API (`GET`) saat halaman pertama dimuat atau tombol **Muat Ulang dari API** ditekan.
- Menambahkan peserta baru ke API (`POST`) dengan validasi input kosong/duplikat dan status pengiriman (`Menyimpan...`).
- Menangani **4 keadaan data**:
  - **Memuat (`loading`)**: menampilkan spinner dan teks status melalui `StatusState`.
  - **Berhasil (`success`)**: menampilkan ringkasan kas, form, tombol aksi, dan daftar peserta.
  - **Kosong (`empty`)**: menampilkan pesan kosong beserta tombol muat ulang saat daftar peserta kosong.
  - **Galat (`error`)**: menampilkan pesan galat dan tombol **Coba Lagi** saat koneksi/API gagal.
- Mengubah status bayar peserta (`Lunas` / `Belum Bayar`), menghapus peserta, mengocok pemenang yang memenuhi syarat, dan mereset putaran arisan.
- Tata letak responsif (diuji pada lebar 360px, 768px, 1280px, dan zoom 200%) dengan target sentuh minimal 44px.

## Teknologi

- React
- Vite
- CSS (responsive layout dengan Flexbox, Grid, dan Media Query)
- Fetch API (`GET` & `POST`)
- ESLint

## Struktur Komponen React

```text
App
├── HeaderArisan
├── StatusState (tampil saat loading / error / empty)
├── FormPeserta
└── DaftarPeserta
    └── ItemPeserta (dirender dengan key={item.id})
```

| Komponen | Props | State |
| :--- | :--- | :--- |
| `App` | Tidak ada (komponen induk) | `peserta`, `status`, `errorApi`, `sedangKirim`, `pemenang`, `pesan`, `notifikasi` |
| `HeaderArisan` | `judul`, `iuran`, `totalPeserta`, `jumlahLunas`, `totalTerkumpul`, `pemenang` | Tidak ada |
| `FormPeserta` | `onTambahPeserta`, `sedangKirim` | `nama`, `error` |
| `DaftarPeserta` | `daftarPeserta`, `onToggleBayar`, `onHapusPeserta` | Tidak ada |
| `ItemPeserta` | `peserta`, `onToggleBayar`, `onHapusPeserta` | Tidak ada |
| `StatusState` | `tipe`, `pesan`, `onRetry` | Tidak ada |

## Integrasi API

Aplikasi menggunakan variabel lingkungan opsional `VITE_API_URL` dengan nilai default API publik:

- **`GET https://jsonplaceholder.typicode.com/users`** — memuat daftar awal peserta arisan dan memetakannya ke format peserta (`id`, `nama`, `sudahBayar`, `sudahMenang`).
- **`POST https://jsonplaceholder.typicode.com/users`** — mengirim data peserta baru dalam format JSON `{ nama, name, sudahBayar, sudahMenang }`.

Untuk menggunakan endpoint lain (misalnya Mock API lab), buat file `.env` di root proyek:

```env
VITE_API_URL=[https://endpoint-api-kamu.example.com/peserta](https://endpoint-api-kamu.example.com/peserta)
```

## Cara Menjalankan Secara Lokal

1. Clone repositori:
   ```bash
   git clone [https://github.com/jabbarazkiyanet-lgtm/simple-arisan.git](https://github.com/jabbarazkiyanet-lgtm/simple-arisan.git)
   cd simple-arisan
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka URL lokal yang tampil di terminal (biasanya `http://localhost:5173`).

### Perintah Lain

- Cek kualitas kode dengan ESLint: `npm run lint`
- Bangun versi produksi: `npm run build`
- Pratinjau hasil build: `npm run preview`

## Struktur Folder

```text
simple-arisan/
├── src/
│   ├── components/
│   │   ├── DaftarPeserta.jsx
│   │   ├── FormPeserta.jsx
│   │   ├── HeaderArisan.jsx
│   │   ├── ItemPeserta.jsx
│   │   └── StatusState.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── README.md
```

## Anggota Kelompok & Pembagian Kerja

- **Muhammad Jabbar Azkiya** — Setup Vite, `App.jsx`, integrasi API `GET` & `POST`, deploy Vercel
- **[Nama Anggota 2]** — `HeaderArisan.jsx`, `FormPeserta.jsx`, validasi form & state pengiriman
- **[Nama Anggota 3]** — `DaftarPeserta.jsx`, `ItemPeserta.jsx`, `StatusState.jsx`, CSS responsif, dan `README.md`

## Keterbatasan & Rencana Pengembangan (UAS)

- JSONPlaceholder bersifat API simulasi, sehingga data baru dari `POST` serta perubahan status lunas/hapus belum tersimpan permanen di server saat halaman di-refresh.
- Rencana lanjutan untuk UAS: menghubungkan semua aksi (`POST`, `PATCH`, `DELETE`) ke backend/database persisten dan menambahkan riwayat pemenang tiap putaran.
