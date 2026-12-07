(() => {

// ============================================================
// DAFTAR SOAL
// Tambah / ubah soal di sini.
// "benar" = nomor pilihan yang benar (mulai dari 0).
// Skor otomatis menyesuaikan jumlah soal (100 / jumlah soal per soal).
// ============================================================
const SOAL = [
  {
    tanya: "Siapa penulis Gurindam Dua Belas?",
    pilihan: [
      "Raja Ali Haji",
      "Raja Haji Fisabilillah",
      "Sultan Mahmud Riayat Syah"
    ],
    benar: 0
  },
  {
    tanya: "Pada tahun berapa Kesultanan Riau-Lingga resmi berdiri setelah Traktat London?",
    pilihan: [
      "1722",
      "1824",
      "1911"
    ],
    benar: 1
  },
  {
    tanya: "Raja Haji Fisabilillah, Yang Dipertuan Muda Riau IV, gugur saat melawan Belanda di...",
    pilihan: [
      "Teluk Ketapang",
      "Batavia",
      "Banda Aceh"
    ],
    benar: 0
  },
  {
    tanya: "Pulau Penyengat diberikan oleh Sultan Mahmud Riayat Syah kepada Engku Puteri Raja Hamidah sebagai...",
    pilihan: [
      "Hadiah kemenangan perang",
      "Mas kawin",
      "Tanda persahabatan dagang"
    ],
    benar: 1
  },
  {
    tanya: "Kuliner khas Kepulauan Riau yang terbuat dari mi sagu kenyal dengan kuah kari ikan bersantan adalah...",
    pilihan: [
      "Gulai Ikan",
      "Lakse",
      "Otak-Otak"
    ],
    benar: 1
  },
  {
    tanya: "Gonggong, hidangan khas Kepulauan Riau, adalah olahan dari...",
    pilihan: [
      "Siput laut",
      "Udang galah",
      "Ubur-ubur"
    ],
    benar: 0
  },
  {
    tanya: "Hidangan khas Natuna dari sagu butir yang dipanggang pipih dan dijuluki \"piza ala Natuna\" adalah...",
    pilihan: [
      "Tabel Mando",
      "Mie Lendir",
      "Luti Gendang"
    ],
    benar: 0
  },
  {
    tanya: "Tarian Melayu yang dipengaruhi budaya Arab dan diiringi gambus serta marwas adalah...",
    pilihan: [
      "Zapin",
      "Kecak",
      "Saman"
    ],
    benar: 0
  },
  {
    tanya: "Satu bait pantun terdiri atas sampiran dan...",
    pilihan: [
      "Isi",
      "Refrain",
      "Prolog"
    ],
    benar: 0
  },
  {
    tanya: "Apa julukan puitis yang sering disematkan untuk Provinsi Kepulauan Riau?",
    pilihan: [
      "Bumi Segantang Lada",
      "Serambi Mekkah",
      "Bumi Lancang Kuning"
    ],
    benar: 0
  }
];


// ============================================================
// ELEMEN HALAMAN
// ============================================================
const form    = document.getElementById('kuis');
const daftar  = document.getElementById('daftarSoal');
const pesan   = document.getElementById('pesan');
const overlay = document.getElementById('overlay');

let sesi = [];


// ============================================================
// FUNGSI BANTU
// ============================================================

// Mengacak urutan isi array (algoritma Fisher-Yates)
function acak(arr) {
  const a = arr.slice();

  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }

  return a;
}

function tutupPopup() {
  overlay.classList.remove('buka');
}


// ============================================================
// TAMPILKAN SOAL
// ============================================================
function render() {
  // Urutan pilihan diacak tiap kali kuis dimulai
  sesi = SOAL.map(s => ({
    tanya: s.tanya,
    kunci: s.pilihan[s.benar],
    pilihan: acak(s.pilihan)
  }));

  daftar.innerHTML = sesi.map((s, i) => `
    <fieldset class="soal" id="soal${i}" style="border:2px solid transparent;margin:0 0 22px;min-width:0">
      <legend style="display:none">Soal ${i + 1}</legend>
      <p>${i + 1}. ${s.tanya}</p>
      ${s.pilihan.map((p, j) => `
        <label>
          <input type="radio" name="q${i}" value="${j}"> ${p}
        </label>`).join('')}
      <span class="kunci"></span>
    </fieldset>`).join('');

  pesan.textContent = '';
}


// ============================================================
// KIRIM JAWABAN KUIS
// ============================================================
form.addEventListener('submit', e => {
  e.preventDefault();

  // 1. Cari soal yang belum dijawab
  const kosong = [];

  sesi.forEach((s, i) => {
    const terpilih = form.querySelector(`input[name="q${i}"]:checked`);
    if (!terpilih) {
      kosong.push(i + 1);
    }
  });

  if (kosong.length) {
    pesan.textContent = `Jawab dulu soal nomor ${kosong.join(', ')} ya.`;
    document.getElementById('soal' + (kosong[0] - 1)).scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    return;
  }

  // 2. Periksa jawaban
  let benar = 0;

  sesi.forEach((s, i) => {
    const terpilih = form.querySelector(`input[name="q${i}"]:checked`);
    const pilih = s.pilihan[+terpilih.value];
    const box = document.getElementById('soal' + i);
    const ok = pilih === s.kunci;

    if (ok) {
      benar++;
    }

    box.classList.remove('benar', 'salah');
    box.classList.add(ok ? 'benar' : 'salah');
    box.querySelector('.kunci').textContent = ok
      ? 'Benar!'
      : 'Salah. Jawaban yang tepat: ' + s.kunci;
  });

  // 3. Hitung dan tampilkan skor
  const salah = sesi.length - benar;
  const skor = Math.round(benar / sesi.length * 100);

  document.getElementById('skorTeks').textContent = skor + '/100';
  document.getElementById('jmlBenar').textContent = benar;
  document.getElementById('jmlSalah').textContent = salah;

  pesan.textContent = '';
  overlay.classList.add('buka');
  document.getElementById('lihat').focus();
});


// ============================================================
// TOMBOL POP-UP HASIL
// ============================================================
document.getElementById('tutup').onclick = tutupPopup;
document.getElementById('lihat').onclick = tutupPopup;

overlay.addEventListener('click', e => {
  if (e.target === overlay) {
    tutupPopup();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    tutupPopup();
  }
});

document.getElementById('ulang').onclick = () => {
  tutupPopup();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};


// Tampilkan soal saat halaman dibuka
render();


// ============================================================
// FORM SARAN
// (belum terhubung ke server: hanya validasi dan pesan terima kasih)
// ============================================================
const formSaran  = document.getElementById('formSaran');
const pesanSaran = document.getElementById('pesanSaran');

formSaran.addEventListener('submit', e => {
  e.preventDefault();

  const isi = document.getElementById('isiSaran').value.trim();
  pesanSaran.classList.remove('sukses');

  if (!isi) {
    pesanSaran.textContent = 'Saran tidak boleh kosong ya.';
    return;
  }

  pesanSaran.classList.add('sukses');
  pesanSaran.textContent = 'Terima kasih atas sarannya!';
  formSaran.reset();
});

})();
