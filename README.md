# Warisan Budaya Melayu Kepulauan Riau

**Lestari Melayu Kepri** adalah website pengenalan budaya Melayu Kepulauan Riau untuk generasi muda, pelajar, mahasiswa, dan wisatawan.
Proyek akhir mata kuliah Perancangan Web (INF11115), Teknik Informatika,
Universitas Maritim Raja Ali Haji, 2026.

🔗 **Live preview:** (isi setelah deploy GitHub Pages)

## Tujuan

Website ini bertujuan memperkenalkan dan melestarikan warisan budaya Melayu Kepulauan Riau, mencakup Tokoh dan Sejarah, Situs Bersejarah, Kesenian (seni pertunjukan), Kuliner, serta Sastra (bahasa dan pantun), sebagai media edukasi bagi generasi muda, mahasiswa, dan wisatawan.

## Pengguna

- Generasi Z, pelajar, mahasiswa, dan peneliti
- Wisatawan lokal dan mancanegara
- Masyarakat umum dan perantau

## Tim

| No  | Nama                             | NIM        | Halaman koding           | Tugas tambahan                   |
| --- | -------------------------------- | ---------- | ------------------------ | -------------------------------- |
| 1   | M. Naufal Abdurrafi              | 2501020014 | Beranda dan fondasi kode | Koordinator, penyunting laporan  |
| 2   | Akhdan Dana Diaksa               | 2501020048 | Kuliner                  | Desainer Figma, slide presentasi |
| 3   | Fery Febrian                     | 2501020049 | Sastra        | Penguji                          |
| 4   | Bagas Argasaputra                | 2501020036 | Tokoh dan Sejarah        | Analis kebutuhan dan survei      |
| 5   | Mohammad Alfin Faris Adz Dzikkri | 2501020032 | Situs bersejarah        | Penguji                          |
| 6   | Gina Mulandari                   | 2501020039 | Kesenian         | Desainer Figma                   |
| 7   | Thara De Seniamarcahanda         | 2501020037 | Kuis dan Saran      | Analis kebutuhan dan survei      |

Dosen pengampu: Berta Erwin SLAM, S.T., M.Kom. dan Rifaldi Herikson, M.Kom.

```markdown
## Fitur
Daftar fitur disusun dari hasil survei (35 responden) dan kebutuhan tugas.
 
- [ ] Navigasi responsif dengan menu hamburger (semua halaman)
- [ ] Lima kategori budaya dan satu halaman Kuis dan Saran yang saling terhubung, dengan Kesenian, Tokoh dan Sejarah, dan Kuliner ditonjolkan di Beranda
- [ ] Galeri foto dengan popup (Kuliner)
- [ ] Pantun acak (Sastra)
- [ ] Accordion atau "baca selengkapnya" (Tokoh dan Sejarah)
- [ ] Pencarian atau urutan daftar (Situs Bersejarah)
- [ ] Filter kategori tari, musik, dan teater (Kesenian)
- [ ] Kuis berskor (Kuis dan Saran)
- [ ] Form saran dengan validasi (Kuis dan Saran)
- [ ] Bagian "Sumber" di setiap halaman
 
Konten tambahan jika waktu cukup: resep dan asal-usul kuliner khas, tahapan upacara adat pernikahan.
 
Centang saat fitur selesai.
```

## Teknologi

HTML, CSS, dan JavaScript murni. Desain di Figma. Dikelola dengan Git dan GitHub.

Bahasa Website: Indonesia.

## Struktur File

```
warisan-budaya-melayu/
├── index.html              # beranda
├── html/                   # halaman lainnya
│   ├── kesenian.html
│   ├── kuis-saran.html
│   ├── kuliner.html
│   ├── sastra.html
│   ├── situs-bersejarah.html
│   ├── tokoh-sejarah.html
|   └── tamplate.html
├── css/
│   ├── style.css           # gaya global (variabel warna, navbar, footer)
│   ├── beranda.css
|   ├── kesenian.css
|   ├── kuis-saran.css
│   ├── kuliner.css
│   ├── sastra.css
│   ├── situs-bersejarah.css
│   └── tokoh-sejarah.css
├── js/
│   ├── script.js           # fungsi global (menu hamburger)
│   ├── kesenian.js
|   ├── kuis-saran.js
│   ├── kuliner.js
│   ├── sastra.js
│   ├── situs-bersejarah.js
│   └── tokoh-sejarah.js
├── assets/
│   └── images/             # foto dan gambar
├── docs/                   # analisis kebutuhan, jadwal, kesepakatan, kontribusi
└── README.md
```

## Cara Menjalankan

1. Clone repo: `git clone https://github.com/naufalabdurrafi/warisan-budaya-melayu.git`
2. Buka folder proyek.
3. Buka `index.html` di browser (atau gunakan ekstensi Live Server di VS Code).

Tidak perlu instalasi tambahan karena proyek ini tidak memakai framework atau library.

## Aturan Pengembangan

- Penamaan file dan class memakai kebab-case, variabel JavaScript memakai camelCase.
- Tanpa inline style dan inline script.
- Setiap halaman memuat `style.css` (global) lalu CSS halamannya sendiri. Contoh di `html/kuliner.html`:
  ```html
  <link rel="stylesheet" href="../css/style.css" />
  <link rel="stylesheet" href="../css/kuliner.css" />
  <script src="../js/script.js" defer></script>
  <script src="../js/kuliner.js" defer></script>
  ```
- Satu halaman HTML dikerjakan satu orang. Perubahan di navbar, footer, atau CSS global diminta lewat Issue ke koordinator.
- Commit dengan awalan `feat:`, `fix:`, `style:`, `docs:`, atau `content:`.
- Kerja di branch masing-masing, lalu gabungkan lewat pull request yang ditinjau koordinator.
- Halaman baru dibuat dengan menyalin `html/tamplate.html`. Bagian header dan footer tidak boleh diubah.
- Setiap halaman memiliki bagian "Sumber" dan foto diberi teks alt.
- Tampilan diuji di lebar 360px (HP) dan 1366px (laptop).

## Sumber Konten

Daftar sumber diisi bertahap.

## Dokumen Perancangan

- [Analisis kebutuhan](docs/analisis-kebutuhan.md)
- [Kontribusi tim](docs/kontribusi.md)
- [Sitemap dan wireframe](https://www.figma.com/design/KQbnFEPJpNIjmKpY6u2cTF/Wireframe-Warisan-Budaya-KEPRI?node-id=0-1&p=f&t=nNbcjjzlKXDCrFxa-0)
