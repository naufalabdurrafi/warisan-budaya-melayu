# Kesepakatan Tim

## Penyimpanan

| Jenis file                      | Disimpan di                                 |
| ------------------------------- | ------------------------------------------- |
| Kode (HTML, CSS, JS)            | GitHub                                      |
| Foto final yang dipakai website | GitHub, folder `assets/images/nama-halaman` |
| Foto mentah dan bahan riset     | Google Drive                                |
| Laporan Word dan slide          | Google Drive                                |
| Sitemap dan wireframe           | Figma, ekspor PDF ke Drive                  |
| Daftar bug                      | GitHub Issues                               |
| Jurnal dan bahan landasan teori | Google Drive                                |

## Aturan GitHub

- Jangan commit langsung ke `main` untuk kode. Satu orang, satu branch, satu halaman (contoh: `fitur/halaman-kuliner`).
- Dokumen kecil di `docs/` dan README boleh langsung ke `main` oleh koordinator, dengan memberi tahu di grup.
- Sebelum mulai bekerja, jalankan `git pull`.
- Pull request ditinjau koordinator sebelum di-merge.
- Awalan pesan commit: `feat:` (fitur atau halaman baru), `fix:` (perbaikan bug), `style:` (perubahan CSS), `docs:` (dokumentasi), `content:` (teks atau gambar).
- Commit kecil dan sering, minimal 3-4 kali per orang per minggu mulai tahap 4.
- Jangan mengubah file milik orang lain tanpa memberi tahu. Perubahan navbar, footer, atau CSS global diminta lewat Issue ke koordinator.
- Email Git harus sama dengan email akun GitHub.
- Untuk dokumen yang diedit bersama (misalnya `docs/analisis-kebutuhan.md`), jalankan `git pull` dulu dan edit hanya bagian milik sendiri, supaya tidak bentrok.

## Aturan kode

- Tanpa inline style dan inline script. Script dimuat dengan atribut `defer`.
- Kebab-case untuk file dan class, camelCase untuk variabel JavaScript.
- `index.html` di root. Halaman lain di folder `html/` dan memanggil CSS dan JS dengan awalan `../`.
- CSS dan JS dipisah per halaman. `style.css` dan `script.js` hanya untuk bagian global.
- Foto dikecilkan sebelum di-commit, diberi nama kebab-case, dan punya teks alt.
- Teks ditulis ulang dengan kata sendiri. Foto milik sendiri atau berlisensi bebas, dan sumber dicatat.
- Bahasa website: Indonesia.
- Halaman baru dibuat dari `html/tamplate.html`. Header dan footer tidak diubah.
- Setiap halaman memiliki bagian "Sumber" untuk teks dan foto.
- Tampilan diuji di lebar 360px dan 1366px.

## Laporan dan jurnal

- Gaya sitasi: APA 7th edition.
- Jurnal terbit maksimal 5 tahun terakhir (2021-2026). Total 15 jurnal.
- Pengelola daftar pustaka: Naufal.
- Bagian laporan diserahkan paling lambat 13 Des dengan nama file seragam `BabX-Judul-Nama.docx`. Nomor dan judul bab disesuaikan dengan template dosen.
- Jurnal disimpan di Drive dengan nama `NamaBelakang-Tahun-Topik.pdf`.
- Tiap jurnal dicatat datanya untuk daftar pustaka: nama jurnal, volume, nomor, halaman, dan DOI atau tautan.

## Komunikasi

- Jam rapat ditentukan saat akan rapat dan diumumkan di grup. Tidak ada pencatat khusus.
- Pesan di grup dibalas maksimal 24 jam.
- Kendala disampaikan sejak dini, bukan di hari tenggat.
- Kalau ada yang tidak bisa mengerjakan tugasnya: diingatkan di grup, dibicarakan di rapat, lalu tugas dialihkan atau dibantu anggota lain.
- Keputusan penting dicatat oleh koordinator di notulen, bukan hanya di chat.
