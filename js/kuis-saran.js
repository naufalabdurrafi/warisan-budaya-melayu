/* kuis-saran.js : logika kuis dan form saran (html/kuis-saran.html)
   Soal ditulis langsung di HTML. Tiap .soal punya atribut data-benar
   berisi nomor pilihan yang benar (mulai dari 0). */

(function () {
  "use strict";

  var formKuis = document.getElementById("kuis");
  var daftarSoal = document.querySelectorAll(".soal");
  var pesanKuis = document.getElementById("pesanKuis");
  var tombolJawab = document.getElementById("tombolJawab");
  var overlay = document.getElementById("overlay");
  var tombolTutup = document.getElementById("tutup");
  var teksSkor = document.getElementById("skor");
  var sudahDijawab = false;

  /* ---------- Kuis ---------- */

  function resetKuis() {
    formKuis.reset();

    daftarSoal.forEach(function (soal) {
      soal.classList.remove("benar", "salah");
      soal.querySelector(".kunci").textContent = "";
    });

    pesanKuis.textContent = "";
    tombolJawab.textContent = "Jawab";
    sudahDijawab = false;
  }

  // Tandai soal yang belum dijawab, lalu gulir ke soal pertama yang terlewat.
  // Mengembalikan jumlah soal yang belum dijawab.
  function tandaiBelumDijawab() {
    var pertama = null;
    var jumlah = 0;

    daftarSoal.forEach(function (soal) {
      if (soal.querySelector("input:checked") === null) {
        jumlah++;
        soal.classList.add("salah");
        soal.querySelector(".kunci").textContent = "Soal ini belum dijawab.";
        if (pertama === null) {
          pertama = soal;
        }
      }
    });

    if (pertama !== null) {
      pertama.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    return jumlah;
  }

  // Saat soal yang ditandai dijawab, hapus tandanya
  formKuis.addEventListener("change", function (e) {
    var soal = e.target.closest(".soal");

    if (soal && !sudahDijawab) {
      soal.classList.remove("salah");
      soal.querySelector(".kunci").textContent = "";
    }
  });

  function periksaJawaban() {
    var jumlahBenar = 0;

    daftarSoal.forEach(function (soal) {
      var kunci = Number(soal.dataset.benar);
      var dipilih = Number(soal.querySelector("input:checked").value);
      var benar = dipilih === kunci;
      var teksKunci = soal.querySelectorAll("label span")[kunci].textContent;

      soal.classList.remove("benar", "salah");
      soal.classList.add(benar ? "benar" : "salah");
      soal.querySelector(".kunci").textContent = benar
        ? "Jawaban kamu benar."
        : "Jawaban yang benar: " + teksKunci;

      if (benar) {
        jumlahBenar++;
      }
    });

    return Math.round((jumlahBenar / daftarSoal.length) * 100);
  }

  formKuis.addEventListener("submit", function (e) {
    e.preventDefault();

    // Setelah dijawab, tombol berubah menjadi "Ulangi Kuis"
    if (sudahDijawab) {
      resetKuis();
      formKuis.scrollIntoView({ behavior: "smooth" });
      return;
    }

    var belum = tandaiBelumDijawab();

    if (belum > 0) {
      pesanKuis.textContent =
        "Masih ada " + belum + " soal yang belum dijawab. Jawab semua soal dulu agar skor muncul.";
      return;
    }

    var skor = periksaJawaban();

    pesanKuis.textContent = "";
    teksSkor.textContent = skor + "/100";
    tombolJawab.textContent = "Ulangi Kuis";
    sudahDijawab = true;

    overlay.classList.add("buka");
    tombolTutup.focus();
  });

  /* ---------- Pop-up skor ---------- */

  function tutupPopup() {
    overlay.classList.remove("buka");
  }

  tombolTutup.addEventListener("click", tutupPopup);

  // Klik area gelap di luar pop-up untuk menutup
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      tutupPopup();
    }
  });

  // Tekan Esc untuk menutup
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      tutupPopup();
    }
  });

  /* ---------- Form saran ---------- */

  var formSaran = document.getElementById("formSaran");
  var pesanSaran = document.getElementById("pesanSaran");

  formSaran.addEventListener("submit", function (e) {
    e.preventDefault();

    var inputNama = document.getElementById("nama");
    var inputSaran = document.getElementById("saran");

    if (inputSaran.value.trim() === "") {
      pesanSaran.className = "pesan";
      pesanSaran.textContent = "Tulis saran kamu dulu sebelum menekan Kirim.";
      return;
    }

    pesanSaran.className = "pesan sukses";
    pesanSaran.textContent = "Terima kasih, saran kamu sudah terkirim.";

    inputNama.value = "";
    inputSaran.value = "";
  });
})();