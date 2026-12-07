document.addEventListener("DOMContentLoaded", function () {
  const inputCari =
    document.getElementById("cariTempat") ||
    document.getElementById("cariSitus") ||
    document.querySelector('input[type="search"]');

  const infoHasil =
    document.getElementById("infoHasilCari") ||
    document.querySelector(".info-hasil-cari");

  const daftarSitus = document.querySelectorAll(
    ".tempat-bersejarah-item, .situs-bersejarah-item"
  );

  if (!inputCari || !daftarSitus.length) return;

  inputCari.addEventListener("input", function () {
    const kataKunci = this.value.toLowerCase().trim();
    let jumlahTampil = 0;

    daftarSitus.forEach(function (item) {
      const teksItem = item.textContent.toLowerCase();
      const cocok = kataKunci === "" || teksItem.includes(kataKunci);
      item.style.display = cocok ? "" : "none";
      if (cocok) jumlahTampil++;
    });

    if (!infoHasil) return;

    if (kataKunci === "") {
      infoHasil.textContent = "Menampilkan " + jumlahTampil + " tempat bersejarah";
    } else if (jumlahTampil === 0) {
      infoHasil.textContent = 'Tidak ditemukan tempat untuk "' + this.value + '"';
    } else {
      infoHasil.textContent = 'Ditemukan ' + jumlahTampil + ' tempat untuk "' + this.value + '"';
    }
  });
});