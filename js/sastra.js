// Pantun acak - halaman Sastra
// Pantun diambil dari kartu pada #kumpulan-pantun, jadi tidak perlu menulis ulang datanya.
document.addEventListener("DOMContentLoaded", function () {
  var kotak = document.getElementById("pantun-acak");
  var teks = document.getElementById("pantun-teks");
  var tombol = document.getElementById("tombol-pantun-acak");
  var kartu = document.querySelectorAll("#kumpulan-pantun .pantun-kartu");
  if (!kotak || !teks || !tombol || kartu.length === 0) return;

  var tag = kotak.querySelector(".tag");
  var daftar = [];

  kartu.forEach(function (k) {
    var p = k.querySelector("p");
    var t = k.querySelector(".tag");
    if (p) daftar.push({ html: p.innerHTML.trim(), jenis: t ? t.textContent.trim() : "Pantun" });
  });

  // Acak urutan (Fisher-Yates) agar semua pantun tampil sekali dulu sebelum berulang.
  var antrean = [];
  var terakhir = teks.innerHTML.trim();

  function kocok() {
    antrean = daftar.slice();
    for (var i = antrean.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var sementara = antrean[i];
      antrean[i] = antrean[j];
      antrean[j] = sementara;
    }
  }

  function ambil() {
    if (antrean.length === 0) kocok();
    var item = antrean.pop();
    // Hindari pantun yang sama dua kali berturut-turut
    if (item.html === terakhir && antrean.length > 0) {
      var lain = antrean.pop();
      antrean.unshift(item);
      item = lain;
    }
    return item;
  }

  teks.setAttribute("aria-live", "polite");

  tombol.addEventListener("click", function () {
    var item = ambil();
    terakhir = item.html;
    kotak.classList.add("berganti");
    window.setTimeout(function () {
      teks.innerHTML = item.html;
      if (tag) tag.textContent = item.jenis;
      kotak.classList.remove("berganti");
    }, 150);
  });
});