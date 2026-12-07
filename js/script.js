// ===== BAGIAN UMUM: mode gelap (dipakai semua halaman) =====
const tombolTema = document.getElementById("tombol-tema");
const KUNCI_TEMA = "tema-ppkpt";

function terapkanTema(isGelap) {
  document.body.classList.toggle("gelap", isGelap);
  if (tombolTema) {
    tombolTema.textContent = isGelap ? "Mode Terang" : "Mode Gelap";
  }
}

const temaTersimpan = localStorage.getItem(KUNCI_TEMA);
terapkanTema(temaTersimpan === "gelap");

if (tombolTema) {
  tombolTema.addEventListener("click", function () {
    const modeGelapBaru = !document.body.classList.contains("gelap");
    terapkanTema(modeGelapBaru);
    localStorage.setItem(KUNCI_TEMA, modeGelapBaru ? "gelap" : "terang");
  });
}

// ===== BAGIAN MAHASISWA 3 (Kegiatan) =====
const kegiatan = [
  {
    id: 1,
    nama: "Sosialisasi Permendikbudristek No. 55 Tahun 2024",
    kategori: "sosialisasi",
    tanggal: "12 November 2026",
    lokasi: "Auditorium Politeknik Negeri Cilacap",
    deskripsi: "Sosialisasi kebijakan pencegahan dan penanganan kekerasan di lingkungan perguruan tinggi bagi seluruh mahasiswa baru dan perwakilan ormawa."
  },
  {
    id: 2,
    nama: "Pelatihan Peer Counselor Mahasiswa PNC",
    kategori: "pelatihan",
    tanggal: "20 November 2026",
    lokasi: "Ruang Seminar Gedung A",
    deskripsi: "Pelatihan pembekalan konselor sebaya untuk memberikan dukungan awal yang aman dan berempati kepada rekan mahasiswa."
  },
  {
    id: 3,
    nama: "Kampanye Kampus Aman & Bebas Kekerasan",
    kategori: "kampanye",
    tanggal: "27 November 2026",
    lokasi: "Plaza Utama Kampus PNC",
    deskripsi: "Aksi kampanye damai, pembagian materi edukasi, serta penandatanganan komitmen bersama civitas akademika demi lingkungan kampus aman."
  },
  {
    id: 4,
    nama: "FGD Penyusunan SOP Penanganan Aduan",
    kategori: "diskusi",
    tanggal: "4 Desember 2026",
    lokasi: "Ruang Rapat Satgas PPKPT",
    deskripsi: "Diskusi kelompok terarah bersama dosen, tenaga kependidikan, dan mahasiswa dalam menyempurnakan alur layanan pelaporan yang aman dan rahasia."
  },
  {
    id: 5,
    nama: "Workshop Pertolongan Pertama Trauma Psikologis",
    kategori: "pelatihan",
    tanggal: "11 Desember 2026",
    lokasi: "Laboratorium Terpadu",
    deskripsi: "Workshop pengenalan prinsip psychological first aid bagi pengurus ormawa dan relawan satgas."
  },
];

const daftarKegiatan = document.getElementById("daftarKegiatan");
const cariKegiatan = document.getElementById("cariKegiatan");
const kategoriKegiatan = document.getElementById("kategoriKegiatan");
const pesanKosong = document.getElementById("pesanKosong");
const modal = document.getElementById("modalKegiatan");
const detailKegiatan = document.getElementById("detailKegiatan");
const tutupModal = document.getElementById("tutupModal");

if (daftarKegiatan && cariKegiatan && kategoriKegiatan) {
  function tampilkanKegiatan() {
    const kataKunci = cariKegiatan.value.toLowerCase().trim();
    const kategori = kategoriKegiatan.value;

    const hasil = kegiatan.filter(item => {
      const cocokNama = item.nama.toLowerCase().includes(kataKunci);
      const cocokKategori = kategori === "semua" || item.kategori === kategori;
      return cocokNama && cocokKategori;
    });

    daftarKegiatan.innerHTML = hasil.map(item => `
      <article class="kartu-kegiatan">
        <span class="label-kategori">${item.kategori}</span>
        <h3>${item.nama}</h3>
        <p><strong>Tanggal:</strong> ${item.tanggal}</p>
        <p><strong>Lokasi:</strong> ${item.lokasi}</p>
        <button type="button" class="btn-detail" data-id="${item.id}" onclick="bukaDetail(${item.id})">Lihat Detail</button>
      </article>
    `).join("");

    if (pesanKosong) {
      pesanKosong.hidden = hasil.length > 0;
    }
  }

  function bukaDetail(id) {
    const item = kegiatan.find(k => k.id == id);
    if (!item || !detailKegiatan || !modal) return;

    detailKegiatan.innerHTML = `
      <p style="margin-bottom: 10px;"><b>Kategori:</b> <span class="label-kategori" style="margin-left: 6px;">${item.kategori}</span></p>
      <p style="margin-top: 12px; line-height: 1.6;"><b>Deskripsi:</b><br>${item.deskripsi}</p>
    `;

    modal.style.display = "flex";
    modal.classList.add("aktif");
    modal.removeAttribute("hidden");
    modal.hidden = false;

    if (tutupModal) {
      tutupModal.focus();
    }
  }

  function tutupModalKegiatan() {
    if (modal) {
      modal.style.display = "none";
      modal.classList.remove("aktif");
      modal.setAttribute("hidden", "");
      modal.hidden = true;
    }
  }

  // Ekspos ke window agar onclick pada tombol selalu bisa memanggilnya
  window.bukaDetail = bukaDetail;
  window.tutupModalKegiatan = tutupModalKegiatan;

  daftarKegiatan.addEventListener("click", function (event) {
    const tombol = event.target.closest(".btn-detail");
    if (tombol) {
      bukaDetail(tombol.dataset.id);
    }
  });

  cariKegiatan.addEventListener("input", tampilkanKegiatan);
  kategoriKegiatan.addEventListener("change", tampilkanKegiatan);

  if (tutupModal) {
    tutupModal.addEventListener("click", tutupModalKegiatan);
  }

  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        tutupModalKegiatan();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        tutupModalKegiatan();
      }
    });
  }

  tampilkanKegiatan();
}

// ===== BAGIAN MAHASISWA 4 (Kontak & Form Laporan) =====
const formKontak = document.getElementById("formKontak");
const statusLaporan = document.getElementById("statusLaporan");

if (formKontak) {
  formKontak.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama")?.value.trim() || "";
    const peran = document.getElementById("peran")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const telepon = document.getElementById("telepon")?.value.trim() || "";
    const jenisKekerasan = document.getElementById("jenisKekerasan")?.value.trim() || "";
    const pesan = document.getElementById("pesan")?.value.trim() || "";
    const persetujuan = document.getElementById("persetujuan")?.checked ?? true;

    if (!nama || !peran || !email || !telepon || !jenisKekerasan || !pesan) {
      alert("Harap lengkapi semua kolom formulir yang bertanda wajib (*).");
      return;
    }

    if (!persetujuan) {
      alert("Harap centang pernyataan persetujuan sebelum mengirim laporan.");
      return;
    }

    const kodeLaporan = "PPKPT-" + Math.floor(100000 + Math.random() * 900000);

    if (statusLaporan) {
      statusLaporan.replaceChildren();
      const title = document.createElement("strong");
      title.textContent = `Laporan Berhasil Dikirim (${kodeLaporan})`;
      const br = document.createElement("br");
      const msg = document.createElement("span");
      msg.textContent = `Terima kasih ${nama}. Laporan kategori ${jenisKekerasan} telah kami terima dan akan segera ditindaklanjuti secara rahasia oleh tim Satgas PPKPT PNC.`;
      statusLaporan.append(title, br, msg);
      statusLaporan.hidden = false;
      statusLaporan.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      alert(`Terima kasih ${nama}, laporan Anda (${kodeLaporan}) berhasil dikirim!`);
    }

    formKontak.reset();
  });
}
