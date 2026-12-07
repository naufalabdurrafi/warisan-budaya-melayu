// kuliner.js : data kuliner Kepulauan Riau, render galeri, dan interaksi pop-up modal

const daftarKuliner = [
  {
    id: "gulai-ikan",
    nama: "Gulai Ikan",
    wilayah: "Pesisir Kepulauan Riau",
    gambar: "assets/images/kuliner/gulai-ikan.jpg",
    alt: "Semangkuk gulai ikan laut segar khas Kepulauan Riau berkuah kuning dengan cabai merah utuh",
    asalUsul:
      "Gulai ikan merupakan salah satu hidangan paling populer di kawasan Melayu, termasuk Kepulauan Riau, yang mengolah ikan laut segar tangkapan pesisir dengan racikan rempah kuat. Di masyarakat Melayu Kepri, hidangan ini berkembang dalam dua karakter utama: gulai bersantan kental yang gurih dengan asam kandis, serta variasi gulai ikan asam pedas tanpa santan yang mengandalkan kesegaran asam jawa atau jeruk kasturi.",
    judulKolom1: "Bahan Utama (Variasi Santan Melayu):",
    isiKolom1: [
      "500 gr ikan laut segar (kakap atau tenggiri)",
      "400 ml santan kelapa",
      "2 lembar daun kunyit (simpulkan)",
      "2 lembar daun salam",
      "1 batang serai (memarkan)",
      "2 buah asam kandis"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "6 siung bawang merah",
      "3 siung bawang putih",
      "3 buah cabai merah",
      "2 cm kunyit",
      "2 cm jahe",
      "1 cm lengkuas",
      "1 sdt ketumbar",
      "Garam dan gula secukupnya"
    ]
  },
  {
    id: "lakse",
    nama: "Lakse",
    wilayah: "Lingga, Karimun & Natuna",
    gambar: "assets/images/kuliner/lakse.png",
    alt: "Sepiring lakse mi sagu khas Kepulauan Riau dengan siraman kuah kari ikan dan belahan jeruk kasturi",
    asalUsul:
      "Lakse merupakan hidangan mi tradisional Melayu Kepulauan Riau yang asal-usulnya tidak terlepas dari percampuran budaya Melayu dan Tionghoa di jalur pelayaran strategis Kepri, sementara catatan Warisan Budaya Kemdikbud yang dikutip media juga mengaitkan akar tradisinya dengan sajian tradisional Kabupaten Pelalawan, Riau. Berbeda dari laksa berbahan beras, mi lakse dibuat dari pengolahan pati batang sagu sehingga bertekstur kenyal dan berwarna bening, lalu disajikan dengan siraman kuah kari ikan bersantan yang kaya rempah di daerah Lingga, Karimun, Natuna, dan Anambas.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "500 gr mi sagu basah",
      "300 ml santan kental & 300 ml santan cair",
      "Daging ikan tongkol/tamban atau 100 gr ikan bilis",
      "Daun kesum (atau daun kari), daun salam, daun jeruk",
      "Pelengkap: tauge, mentimun, kol, bawang goreng, sambal"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "10 cabai merah keriting & 5 cabai rawit",
      "5 siung bawang putih & 8 siung bawang merah",
      "3 butir kemiri",
      "1 ruas kunyit & 1 ruas lengkuas",
      "1 sdm ketumbar & 2 sdm kelapa parut sangrai",
      "Garam, gula, dan kaldu bubuk secukupnya"
    ]
  },
  {
    id: "otak-otak",
    nama: "Otak-Otak",
    wilayah: "Tanjungpinang & Bintan",
    gambar: "assets/images/kuliner/otak-otak.jpg",
    alt: "Otak-otak ikan khas Tanjungpinang dan Bintan berwarna jingga kemerahan yang dibungkus daun kelapa dan dibakar",
    asalUsul:
      "Menurut rujukan ensiklopedia komunitas Wikipedia bahasa Melayu, asal-usul otak-otak banyak dikaitkan dengan tradisi nelayan di pesisir Muar (Johor) yang mengolah sisa hasil tangkapan laut bernilai tinggi agar tidak terbuang sebelum menyebar ke Kepulauan Riau dan Singapura. Di Tanjungpinang dan Bintan, otak-otak berkembang menjadi kudapan ikonik dan buah tangan khas dengan ciri adonan ikan tenggiri atau sotong berwarna jingga kemerahan yang dibungkus daun kelapa atau daun pisang lalu dibakar di atas bara.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "Daging ikan tenggiri giling (atau sotong/udang)",
      "Tepung gandum atau tapioka (kadar sekitar 20%)",
      "Santan kelapa",
      "Daun kelapa muda atau daun pisang untuk membungkus"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "Cabai kering (memberi warna jingga kemerahan)",
      "Bawang merah & bawang putih",
      "Kunyit hidup & jahe",
      "Serai & ketumbar"
    ]
  },
  {
    id: "gonggong",
    nama: "Gonggong",
    wilayah: "Tanjungpinang, Bintan & Batam",
    gambar: "assets/images/kuliner/siput-gonggong.jpg",
    alt: "Sajian siput laut gonggong rebus bercangkang utuh disajikan bersama sambal cocolan merah",
    asalUsul:
      "Gonggong adalah siput laut lokal (Laevistrombus canarium atau Strombus turturella) yang banyak hidup di perairan dangkal berpasir lumpur sekitar Pulau Bintan dan Batam. Menjadi ikon kuliner Kota Tanjungpinang—hingga diangkat menjadi motif batik daerah yang mencerminkan geografi Kepri yang 95% berupa lautan—sajian yang sering dijuluki 'escargot khas Kepri' ini lazim direbus lalu dicungkil dagingnya yang kenyal dengan tusuk gigi.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "Siput laut gonggong segar bercangkang utuh (cuci bersih)",
      "Air secukupnya untuk merebus",
      "Tusuk gigi kayu sebagai alat bantu makan"
    ],
    judulKolom2: "Bumbu & Pelengkap Khas:",
    isiKolom2: [
      "Serai atau bumbu rebus penghilang bau amis",
      "Cocolan sambal cabai, sambal kacang, sambal kecap, atau sambal tauco",
      "Kecap asin dan potongan cabai rawit"
    ]
  },
  {
    id: "mie-lendir",
    nama: "Mie Lendir",
    wilayah: "Tanjungpinang, Batam & Karimun",
    gambar: "assets/images/kuliner/mie-lendir.jpg",
    alt: "Sepiring mie lendir dengan kuah kacang kental, irisan telur rebus, tauge, cabai rawit hijau, dan bawang goreng",
    asalUsul:
      "Merujuk catatan budayawan Melayu Riau Rida K. Liamsi yang dikutip media IDN Times, kuliner sarapan ini bermula sekitar tahun 1960 saat dijajakan berkeliling oleh seorang pedagang asal Jawa bernama Pak Sailun sehingga dikenal sebagai 'Mie Pak Sailun', sebelum diteruskan pedagang lain di kedai-kedai Tanjungpinang, Batam, dan Tanjung Balai Karimun. Julukan 'mie lendir' diberikan karena kuah kacangnya yang berwarna cokelat pekat bertekstur sangat kental mengilap.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "500 gr mi kuning basah (atau mi lidi)",
      "500 gr ubi jalar (rebus & haluskan)",
      "100 gr kacang tanah goreng (haluskan)",
      "1 sdm tepung maizena (larutkan)",
      "Taoge rebus, telur rebus, daun bawang, seledri, cabai rawit hijau, bawang goreng"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "7 siung bawang merah & 4–5 siung bawang putih",
      "5–7 cabai merah keriting",
      "1–2 ruas kencur",
      "1–2 batang serai (geprek) & 2–5 lembar daun salam",
      "100 gr gula merah sisir",
      "Garam dan penyedap rasa secukupnya"
    ]
  },
  {
    id: "tabel-mando",
    nama: "Tabel Mando",
    wilayah: "Kabupaten Natuna",
    gambar: "assets/images/kuliner/tabel-mando.jpg",
    alt: "Tabel mando khas Kabupaten Natuna berbahan sagu butir dan suwiran ikan panggang di atas piring hijau",
    asalUsul:
      "Tabel mando—juga disebut tipeng mando—merupakan hidangan utama tradisional masyarakat Kabupaten Natuna yang menurut penuturan warga Natuna dalam liputan Kompas tercipta sebagai pangan lokal saat menghadapi cuaca ekstrem. Sagu butir dipipihkan dan dipanggang di atas loyang tipis dengan sedikit minyak menyerupai martabak datar, sehingga kerap dijuluki 'piza ala Natuna' yang paling nikmat disantap selagi hangat sebelum mengeras saat dingin.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "Sagu butir khas Natuna",
      "Parutan kelapa muda (untuk rasa gurih)",
      "Sedikit minyak goreng untuk memanggang"
    ],
    judulKolom2: "Bumbu & Isian Khas:",
    isiKolom2: [
      "Suwiran ikan tongkol atau tuna berbumbu",
      "Pilihan hasil laut lain seperti cumi, sotong, kepiting, atau gurita"
    ]
  },
  {
    id: "kernas",
    nama: "Kernas",
    wilayah: "Kabupaten Natuna",
    gambar: "assets/images/kuliner/kernas-natuna.jpg",
    alt: "Kernas goreng khas Kabupaten Natuna berbalut butiran sagu renyah disajikan dengan sambal",
    asalUsul:
      "Kernas (atau kasam) merupakan olahan tradisional khas Kabupaten Natuna yang telah masuk dalam daftar 26 warisan budaya Natuna berstatus Hak Kekayaan Intelektual (HAKI) komunal dari Kemenkumham. Memanfaatkan melimpahnya hasil laut ikan tongkol dan tuna, adonan ikan berbumbu dibalut sagu butir lalu digoreng renyah hingga butiran sagunya menonjol menyerupai nugget, sehingga dikenal luas sebagai 'nuget Natuna'.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "500 gr daging ikan tongkol (atau tuna) segar yang dihaluskan",
      "150 gr sagu butir (disiram sedikit air hangat atau disangrai tanpa minyak)",
      "1 butir telur",
      "Minyak goreng secukupnya"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "5 siung bawang merah & 3 siung bawang putih",
      "1 sdt lada hitam",
      "7–8 buah cabai rawit (opsional)",
      "Garam dan penyedap secukupnya",
      "Pelengkap: saus/sambal cabai kering pedas-asam"
    ]
  },
  {
    id: "mie-tarempa",
    nama: "Mie Tarempa",
    wilayah: "Kepulauan Anambas",
    gambar: "assets/images/kuliner/mie-tarempa.jpg",
    alt: "Sepiring mie tarempa pipih berwarna kemerahan khas Kepulauan Anambas dengan suwiran ikan tongkol dan acar cabai",
    asalUsul:
      "Mie Tarempa berasal dari daerah Tarempa di Kabupaten Kepulauan Anambas dan berkembang luas menjadi menu sarapan serta santapan favorit di Tanjungpinang dan Batam. Mi telur pipihnya (lebih ramping daripada kwetiau) dimasak hingga berwarna kemerahan dengan rasa asam, manis, pedas, dan gurih dari suwiran ikan tongkol; versi otentiknya disajikan kering tanpa kuah, lalu muncul variasi lembab (sedikit kuah) yang paling diminati serta versi basah.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "100 gr mi gepeng/pipih",
      "100 gr daging ikan tongkol (rebus & cincang/suwir)",
      "1 butir telur (orak-arik)",
      "50 gr taoge & 300 ml air kaldu ikan",
      "Pelengkap: acar cabai hijau dan bawang goreng"
    ],
    judulKolom2: "Bumbu Khas:",
    isiKolom2: [
      "2 siung bawang merah & 2 siung bawang putih",
      "6 buah cabai merah keriting & 4–10 buah cabai rawit merah",
      "2 sdt saus tiram & 1 sdm saus tomat",
      "2 sdt kecap asin & 1 sdt kecap manis",
      "Garam secukupnya"
    ]
  },
  {
    id: "luti-gendang",
    nama: "Luti Gendang",
    wilayah: "Kepulauan Anambas & Batam",
    gambar: "assets/images/kuliner/luti-gendang.jpeg",
    alt: "Roti goreng lonjong luti gendang khas Kepulauan Anambas berisi abon ikan tongkol berbumbu",
    asalUsul:
      "Luti gendang adalah roti goreng lonjong berisi abon atau serunding ikan tongkol berbumbu dari Tarempa, Kepulauan Anambas, yang juga menjadi oleh-oleh khas Batam serta camilan populer di kedai kopi. Menurut penelusuran Tribun Batam dan IDN Times, nama unik ini lahir ketika warga peranakan Tionghoa-Melayu di Anambas melafalkan kata 'roti' menjadi luti, sedangkan kata gendang berasal dari istilah ghendang (atau rendang) yang dalam bahasa Tarempa bermakna digoreng.",
    judulKolom1: "Bahan Utama:",
    isiKolom1: [
      "350 gr tepung terigu serbaguna & 2 sdt ragi instan",
      "275 ml susu cair & 2 butir telur",
      "100 gr margarin leleh",
      "1,5 sdm gula pasir & ½ sdt garam",
      "350 gr ikan tongkol asap atau kukus (suwir halus)"
    ],
    judulKolom2: "Bumbu Khas (Isian Ikan):",
    isiKolom2: [
      "12 butir bawang merah & 7 siung bawang putih",
      "5 buah cabai merah keriting & 7 buah cabai rawit merah",
      "5 lembar daun jeruk",
      "1 sdm gula merah, 1 sdt air asam jawa, 1 sdt garam"
    ]
  }
];

const galeriKuliner = document.getElementById("galeri-kuliner");
const modalKuliner = document.getElementById("modal-kuliner");
const modalKartu = document.getElementById("modal-kartu");
const tombolTutupModal = document.getElementById("tombol-tutup-modal");
const modalJudul = document.getElementById("modal-judul");
const modalAsalUsul = document.getElementById("modal-asal-usul");
const modalJudulKolom1 = document.getElementById("modal-judul-kolom1");
const modalIsiKolom1 = document.getElementById("modal-isi-kolom1");
const modalJudulKolom2 = document.getElementById("modal-judul-kolom2");
const modalIsiKolom2 = document.getElementById("modal-isi-kolom2");
const modalGambar = document.getElementById("modal-gambar");

const prefixAset =
  galeriKuliner && galeriKuliner.dataset.jalurAset !== undefined
    ? galeriKuliner.dataset.jalurAset
    : "../";

let elemenPemicuTerakhir = null;

function buatDaftarPoin(elemenDaftar, daftarPoin) {
  elemenDaftar.replaceChildren();
  daftarPoin.forEach(function (teksPoin) {
    const item = document.createElement("li");
    item.textContent = teksPoin;
    elemenDaftar.appendChild(item);
  });
}

function ambilDaftarTampil() {
  const pilihan = galeriKuliner && galeriKuliner.dataset.pilihan;
  if (!pilihan) {
    return daftarKuliner.map(function (kuliner, indeks) {
      return { kuliner, indeksAsli: indeks };
    });
  }

  return pilihan
    .split(",")
    .map(function (id) {
      return id.trim();
    })
    .map(function (id) {
      const indeksAsli = daftarKuliner.findIndex(function (item) {
        return item.id === id;
      });
      return indeksAsli === -1
        ? null
        : { kuliner: daftarKuliner[indeksAsli], indeksAsli };
    })
    .filter(Boolean);
}

function renderGaleri() {
  if (!galeriKuliner) return;

  const fragmen = document.createDocumentFragment();

  ambilDaftarTampil().forEach(function (entri) {
    const { kuliner, indeksAsli } = entri;
    const tombolKartu = document.createElement("button");
    tombolKartu.type = "button";
    tombolKartu.className = "kartu-kuliner";
    tombolKartu.dataset.indeks = String(indeksAsli);
    tombolKartu.setAttribute("aria-label", `Lihat detail ${kuliner.nama} dari ${kuliner.wilayah}`);

    const gambar = document.createElement("img");
    gambar.src = prefixAset + kuliner.gambar;
    gambar.alt = kuliner.alt;
    gambar.loading = "lazy";

    const keterangan = document.createElement("span");
    keterangan.className = "kartu-keterangan";

    const namaKuliner = document.createElement("strong");
    namaKuliner.className = "kartu-nama";
    namaKuliner.textContent = kuliner.nama;

    const wilayahKuliner = document.createElement("small");
    wilayahKuliner.className = "kartu-wilayah";
    wilayahKuliner.textContent = kuliner.wilayah;

    keterangan.append(namaKuliner, wilayahKuliner);
    tombolKartu.append(gambar, keterangan);
    fragmen.appendChild(tombolKartu);
  });

  galeriKuliner.replaceChildren(fragmen);
}

function bukaModal(indeks) {
  const data = daftarKuliner[indeks];
  if (!data || !modalKuliner) return;

  elemenPemicuTerakhir = document.activeElement;

  modalJudul.textContent = data.nama;
  modalAsalUsul.textContent = data.asalUsul;
  modalJudulKolom1.textContent = data.judulKolom1;
  buatDaftarPoin(modalIsiKolom1, data.isiKolom1);
  modalJudulKolom2.textContent = data.judulKolom2;
  buatDaftarPoin(modalIsiKolom2, data.isiKolom2);

  modalGambar.src = prefixAset + data.gambar;
  modalGambar.alt = data.alt;

  modalKuliner.hidden = false;
  document.body.classList.add("modal-terbuka");
  if (modalKartu) {
    modalKartu.scrollTop = 0;
  }
  tombolTutupModal.focus();
}

function tutupModal() {
  if (!modalKuliner || modalKuliner.hidden) return;

  modalKuliner.hidden = true;
  document.body.classList.remove("modal-terbuka");

  if (elemenPemicuTerakhir && typeof elemenPemicuTerakhir.focus === "function") {
    elemenPemicuTerakhir.focus();
    elemenPemicuTerakhir = null;
  }
}

renderGaleri();

if (galeriKuliner) {
  galeriKuliner.addEventListener("click", function (event) {
    const kartu = event.target.closest(".kartu-kuliner");
    if (!kartu) return;

    const indeks = Number(kartu.dataset.indeks);
    if (!Number.isNaN(indeks)) {
      bukaModal(indeks);
    }
  });
}

if (tombolTutupModal) {
  tombolTutupModal.addEventListener("click", tutupModal);
}

if (modalKuliner) {
  modalKuliner.addEventListener("click", function (event) {
    if (event.target === modalKuliner) {
      tutupModal();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modalKuliner && !modalKuliner.hidden) {
    tutupModal();
  }
});
