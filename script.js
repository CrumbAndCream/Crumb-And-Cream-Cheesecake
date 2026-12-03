const NOMOR_WA ="6285786303570";
const PESAN_DEFAULT = "Halo Crumb & Cream, saya mau tanya/pesan cheesecake.";

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function bersihkanNomor(nomor) {
  return String(nomor).replace(/\D/g, "");
}

function bukaWhatsApp(pesanKustom) {
  const nomorBersih = bersihkanNomor(NOMOR_WA);
  const teks = encodeURIComponent(pesanKustom || PESAN_DEFAULT);
  const url = `https://wa.me/${nomorBersih}?text=${teks}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

 document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.classList.toggle("open", isOpen);
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetSelector = this.getAttribute("href");
            if (!targetSelector || !targetSelector.startsWith("#")) return;

            const targetSection = document.querySelector(targetSelector);
            if (!targetSection) return;

            document.querySelectorAll("article[data-nama]").forEach(function (kartu) {
    const namaProduk = kartu.getAttribute("data-nama");
    const hargaSatuan = Number(kartu.getAttribute("data-harga")) || 0;

    const btnMinus = kartu.querySelector(".minus");
    const btnPlus = kartu.querySelector(".plus");
    const qtyEl = kartu.querySelector(".qty-value");
    const subtotalEl = kartu.querySelector(".subtotal-nilai");
    const btnBeli = kartu.querySelector(".btn-beli");

    if (!btnMinus || !btnPlus || !qtyEl || !subtotalEl || !btnBeli) return;

    let jumlah = 1;

    function perbaruiTampilan() {
      qtyEl.textContent = jumlah;
      subtotalEl.textContent = formatRupiah(hargaSatuan * jumlah);
    }

    // 1. Tombol chat & floating WA (.wa-trigger)
  document.querySelectorAll(".wa-trigger").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      const pesan = tombol.getAttribute("data-pesan");
      bukaWhatsApp(pesan);
    });
  });

  // 2. Fitur beli produk (+ / -, subtotal, dan Beli Sekarang)
  document.querySelectorAll("article[data-nama]").forEach(function (kartu) {
    const namaProduk = kartu.getAttribute("data-nama");
    const hargaSatuan = Number(kartu.getAttribute("data-harga")) || 0;

    const btnMinus = kartu.querySelector(".minus");
    const btnPlus = kartu.querySelector(".plus");
    const qtyEl = kartu.querySelector(".qty-value");
    const subtotalEl = kartu.querySelector(".subtotal-nilai");
    const btnBeli = kartu.querySelector(".btn-beli");

    if (!btnMinus || !btnPlus || !qtyEl || !subtotalEl || !btnBeli) return;

    let jumlah = 1;

    function perbaruiTampilan() {
      qtyEl.textContent = jumlah;
      subtotalEl.textContent = formatRupiah(hargaSatuan * jumlah);
    }

    btnPlus.addEventListener("click", function () {
      jumlah += 1;
      perbaruiTampilan();
    });

    btnMinus.addEventListener("click", function () {
      if (jumlah > 1) {
        jumlah -= 1;
        perbaruiTampilan();
      }
    });

    btnBeli.addEventListener("click", function () {
      const totalHarga = hargaSatuan * jumlah;
      const pesan =
        `Halo, saya ingin memesan produk berikut:\n` +
        `- Produk: ${namaProduk}\n` +
        `- Jumlah: ${jumlah}\n` +
        `- Harga Satuan: ${formatRupiah(hargaSatuan)}\n` +
        `- Total: ${formatRupiah(totalHarga)}`;

      bukaWhatsApp(pesan);
    });

    perbaruiTampilan();
  });

    btnPlus.addEventListener("click", function () {
      jumlah += 1;
      perbaruiTampilan();
    });

    btnMinus.addEventListener("click", function () {
      if (jumlah > 1) {
        jumlah -= 1;
        perbaruiTampilan();
      }
    });

    btnBeli.addEventListener("click", function () {
      const totalHarga = hargaSatuan * jumlah;
      const pesan =
        `Halo, saya ingin memesan produk berikut:\n` +
        `- Produk: ${namaProduk}\n` +
        `- Jumlah: ${jumlah}\n` +
        `- Harga Satuan: ${formatRupiah(hargaSatuan)}\n` +
        `- Total: ${formatRupiah(totalHarga)}`;

      const nomorBersih = bersihkanNomor(NOMOR_WA_PENJUAL);
      const url = `https://wa.me/${nomorBersih}?text=${encodeURIComponent(pesan)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    perbaruiTampilan();
  });
            event.preventDefault();

            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            navMenu.classList.remove("active");
            menuToggle.classList.remove("open");
        });
    });

    function handleHeaderOnScroll() {
        const scrollPosition = window.scrollY;
        header.classList.toggle("scrolled", scrollPosition > 40);

        const currentPos = scrollPosition + header.offsetHeight + 80;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (currentPos >= top && currentPos < top + height) {
                navLinks.forEach(function (link) {
                    const isMatch = link.getAttribute("href") === `#${id}`;
                    link.classList.toggle("active", isMatch);
                });
            }
        });
    }

    window.addEventListener("scroll", handleHeaderOnScroll, { passive: true });
    handleHeaderOnScroll();
});