// Indikator bahwa file JS berhasil dimuat
console.log("JavaScript Poliban DigiCraft Studio siap digunakan.");

/* A. LOGIKA UNTUK HALAMAN PRODUK (produk.html) */

// 1. Fungsi Konfirmasi Pemesanan Paket Layanan
function pesanPaket(namaPaket, harga) {
    let konfirmasi = confirm(
        "Anda memilih paket: " + namaPaket + " (" + harga + ")\n" +
        "Apakah Anda ingin melanjutkan ke halaman formulir kontak?"
    );

    if (konfirmasi) {
        // Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

// 2. Fungsi Simulasi Hitung Estimasi Biaya
function hitungEstimasi() {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // Validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("Peringatan: Silakan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }

    let hargaDasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // Tampilkan hasil ke DOM dengan format Rupiah
    hasilText.innerText = "Rp " + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080"; // Aksen warna Teal Poliban
}

/* B. LOGIKA UNTUK HALAMAN KONTAK (kontak.html) - DYNAMIC FORM INPUT */

// Hitungan indeks untuk penomoran field dinamis
let jumlahLink = 1;

// Fungsi Menambah Inputan Link Referensi Baru
function tambahInputLink() {
    jumlahLink++;

    // 1. Ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. Buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // 3. Masukkan template HTML untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
        <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahLink}.com" class="input-dynamic">
        <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">Hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("Input link referensi ke-" + jumlahLink + " berhasil ditambahkan.");
}

// Fungsi Menghapus Baris Inputan Tertentu
function hapusInputLink(rowId) {
    let barisTarget = document.getElementById(rowId);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Elemen " + rowId + " berhasil dihapus.");
    }
}








// 1. Smooth scroll saat klik link navigasi atau tombol anchor (#...)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId && targetId.length > 1) {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

// 2. Tangkap pilihan paket saat tombol "Pilih Paket ..." diklik
const paketButtons = document.querySelectorAll(".pricing-card .btn");
const kontakSection = document.getElementById("kontak");

paketButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".pricing-card");
    const namaPaket = card ? card.querySelector("h3")?.textContent.trim() : "Paket";
    const hargaPaket = card ? card.querySelector(".price")?.textContent.trim() : "";

    if (kontakSection) {
      let infoPilihan = document.getElementById("info-paket-dipilih");
      if (!infoPilihan) {
        infoPilihan = document.createElement("p");
        infoPilihan.id = "info-paket-dipilih";
        infoPilihan.style.marginTop = "0.5rem";
        infoPilihan.style.fontWeight = "600";
        kontakSection.querySelector(".footer-content")?.appendChild(infoPilihan);
      }
      infoPilihan.textContent = `Paket dipilih: ${namaPaket} (${hargaPaket})`;
    }
  });
});