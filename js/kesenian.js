/* kesenian.js : filter jenis kesenian (html/kesenian.html) */
document.addEventListener('DOMContentLoaded', function () {
  var tombolFilter = document.querySelectorAll('.tombol-filter');
  var kartu = document.querySelectorAll('.seni-item');

  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      tombolFilter.forEach(function (b) { b.classList.remove('aktif'); });
      tombol.classList.add('aktif');

      var pilihan = tombol.dataset.filter;
      kartu.forEach(function (item) {
        item.hidden = !(pilihan === 'semua' || item.dataset.jenis === pilihan);
      });
    });
  });
});