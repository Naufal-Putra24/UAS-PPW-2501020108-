// ===== 1. PENCARIAN, FILTER, DAN RESET =====

const cari = document.getElementById("cari");
const kategori = document.getElementById("kategori");
const semuaKartu = document.querySelectorAll(".kartu");
const kosong = document.getElementById("kosong");

function saringKartu() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;

  semuaKartu.forEach(function (kartu) {
    const cocokKata = kartu.textContent.toLowerCase().includes(kata);
    const cocokKategori = kategori.value === "Semua" || kategori.value === kartu.dataset.kategori;

    // Kartu tampil kalau kata kunci DAN kategorinya cocok
    if (cocokKata && cocokKategori) {
      kartu.hidden = false;
      jumlah++;
    } else {
      kartu.hidden = true;
    }
  });

  // Pesan muncul kalau tidak ada kartu yang tampil
  if (jumlah === 0) {
    kosong.textContent = "Tidak ada layanan yang cocok. Coba kata lain atau tekan Reset.";
  } else {
    kosong.textContent = "";
  }
}

cari.addEventListener("input", saringKartu);
kategori.addEventListener("change", saringKartu);

document.getElementById("reset").addEventListener("click", function () {
  cari.value = "";
  kategori.value = "Semua";
  saringKartu();
});


// ===== 2. VALIDASI FORMULIR =====

const formulir = document.getElementById("formulir");
const sukses = document.getElementById("sukses");

// Menampilkan pesan kalau isinya salah, menghapus pesan kalau benar
function cekKolom(id, benar, pesan) {
  document.getElementById("error-" + id).textContent = benar ? "" : pesan;
  return benar;
}

formulir.addEventListener("submit", function (event) {
  event.preventDefault(); // halaman tidak dimuat ulang
  sukses.textContent = "";

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const topik = document.getElementById("topik").value;
  const pesan = document.getElementById("pesan").value.trim();

  // Pola email: teks @ teks . teks, tanpa spasi
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const namaBenar = cekKolom("nama", nama !== "", "Isi nama kamu.");
  const emailBenar = cekKolom("email", polaEmail.test(email), "Tulis email dengan format nama@contoh.com.");
  const topikBenar = cekKolom("topik", topik !== "", "Pilih salah satu topik.");
  const pesanBenar = cekKolom("pesan", pesan.length >= 10, "Tulis pesan minimal 10 karakter.");

  if (namaBenar && emailBenar && topikBenar && pesanBenar) {
    sukses.textContent = "Berhasil! Terima kasih, " + nama + ". Ini simulasi, jadi data tidak dikirim ke server.";
    formulir.reset();
  }
});
