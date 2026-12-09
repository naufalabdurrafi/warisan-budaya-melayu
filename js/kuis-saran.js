/* kuis-saran.js : logika kuis dan form saran (html/kuis-saran.html)
   Soal ditulis langsung di HTML. Jawaban benar ditandai atribut data-benar
   pada tiap .soal (nomor pilihan, mulai dari 0). */

const $ = id => document.getElementById(id);

const form = $("kuis");
const soal = document.querySelectorAll(".soal");
const pesan = $("pesanKuis");
const overlay = $("overlay");
const tombolJawab = $("tombolJawab");
let sudahDijawab = false;

/* ---------- Kembalikan kuis ke keadaan awal ---------- */
function ulangi() {
  form.reset();
  soal.forEach(el => {
    el.classList.remove("benar", "salah");
    el.querySelector(".kunci").textContent = "";
  });
  pesan.textContent = "";
  sudahDijawab = false;
  tombolJawab.textContent = "Jawab";
}

/* ---------- Tombol Jawab ---------- */
form.addEventListener("submit", e => {
  e.preventDefault();

  // Setelah dijawab, tombol berubah menjadi "Ulangi Kuis"
  if (sudahDijawab) {
    ulangi();
    form.scrollIntoView({ behavior: "smooth" });
    return;
  }

  // Semua soal harus dijawab dulu
  const terjawab = [...soal].every(el => el.querySelector("input:checked"));
  if (!terjawab) {
    pesan.className = "pesan";
    pesan.textContent = "Jawab semua soal dulu sebelum menekan Jawab.";
    return;
  }

  // Periksa jawaban satu per satu
  let benar = 0;

  soal.forEach(el => {
    const kunci = +el.dataset.benar;
    const ok = +el.querySelector("input:checked").value === kunci;
    const teksBenar = el.querySelectorAll("label span")[kunci].textContent;

    el.classList.remove("benar", "salah");
    el.classList.add(ok ? "benar" : "salah");

    el.querySelector(".kunci").textContent = ok
      ? "Jawaban kamu benar."
      : "Jawaban yang benar: " + teksBenar;

    if (ok) benar++;
  });

  // Hitung skor dan isi pop-up
  const skor = Math.round(benar / soal.length * 100);
  $("skor").textContent = skor + "/100";

  pesan.textContent = "";
  sudahDijawab = true;
  tombolJawab.textContent = "Ulangi Kuis";
  overlay.classList.add("buka");
  $("tutup").focus();
});

/* ---------- Pop-up hasil ---------- */
const tutup = () => overlay.classList.remove("buka");

$("tutup").onclick = tutup;

// Klik area gelap di luar pop-up untuk menutup
overlay.addEventListener("click", e => {
  if (e.target === overlay) tutup();
});

// Tekan Esc untuk menutup
document.addEventListener("keydown", e => {
  if (e.key === "Escape") tutup();
});

/* ---------- Form saran ---------- */
$("formSaran").addEventListener("submit", e => {
  e.preventDefault();

  const p = $("pesanSaran");

  if (!$("saran").value.trim()) {
    p.className = "pesan";
    p.textContent = "Tulis saran kamu dulu sebelum menekan Kirim.";
    return;
  }

  p.className = "pesan sukses";
  p.textContent = "Terima kasih, saran kamu sudah terkirim.";

  $("nama").value = "";
  $("saran").value = "";
});