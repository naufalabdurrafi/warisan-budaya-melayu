document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("cariTempat");
  const infoHasil = document.getElementById("infoHasilCari");
  const filterButtons = Array.from(document.querySelectorAll(".pil-filter"));
  const cards = Array.from(document.querySelectorAll(".daftar-kartu-tempat .situs-bersejarah-item"));

  let activeFilter = "";

  function perbaruiTampilan() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let tampil = 0;

    cards.forEach((card) => {
      const teksKartu = card.textContent.toLowerCase();
      const cocokFilter = !activeFilter || teksKartu.includes(activeFilter);
      const cocokCari = !query || teksKartu.includes(query);
      const tampilkan = cocokFilter && cocokCari;

      card.style.display = tampilkan ? "" : "none";
      if (tampilkan) tampil++;
    });

    if (infoHasil) {
      infoHasil.textContent = `Menampilkan ${tampil} dari ${cards.length} tempat`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nilaiFilter = (btn.dataset.filter || btn.textContent).trim().toLowerCase();

      if (activeFilter === nilaiFilter) {
        activeFilter = "";
        btn.classList.remove("aktif");
      } else {
        activeFilter = nilaiFilter;
        filterButtons.forEach((b) => b.classList.remove("aktif"));
        btn.classList.add("aktif");
      }

      perbaruiTampilan();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", perbaruiTampilan);
  }

  perbaruiTampilan();
});