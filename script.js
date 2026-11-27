/* ---------- Data film ----------*/
const films = [
  { id: 1,  judul: "Laskar Pelangi",        tahun: 2008, genre: "Drama",        negara: "Indonesia",       durasi: 125, skor: 8.0, c1: "#1f4d45", c2: "#d9a21b", sinopsis: "Sepuluh murid dan dua guru bertahan di sekolah reyot di Belitung demi mimpi bisa terus belajar." },
  { id: 2,  judul: "Pengabdi Setan",        tahun: 2017, genre: "Horor",        negara: "Indonesia",       durasi: 107, skor: 8.2, c1: "#5a1410", c2: "#c9a34a", sinopsis: "Keluarga yang baru ditinggal sang ibu mulai diganggu kejadian ganjil di rumah terpencil." },
  { id: 3,  judul: "The Raid",              tahun: 2011, genre: "Aksi",         negara: "Indonesia",       durasi: 101, skor: 8.5, c1: "#7a1d14", c2: "#222",    sinopsis: "Satu tim polisi terjebak di gedung apartemen yang dikuasai gembong narkoba." },
  { id: 4,  judul: "Ada Apa dengan Cinta?",  tahun: 2002, genre: "Romantis",     negara: "Indonesia",       durasi: 112, skor: 7.8, c1: "#a8456a", c2: "#f2c14e", sinopsis: "Cinta dan Rangga, dua anak SMA pecinta sastra, saling dekat lewat puisi dan buku." },
  { id: 5,  judul: "Parasite",              tahun: 2019, genre: "Thriller",     negara: "Korea Selatan",   durasi: 132, skor: 9.0, c1: "#2e3b2f", c2: "#d9d3b6", sinopsis: "Keluarga miskin menyusup bekerja di rumah keluarga kaya, lalu rencananya mulai goyah." },
  { id: 6,  judul: "Spirited Away",         tahun: 2001, genre: "Animasi",      negara: "Jepang",          durasi: 125, skor: 9.0, c1: "#2a5d8f", c2: "#e86a4a", sinopsis: "Chihiro tersesat di dunia roh dan harus bekerja di pemandian demi menyelamatkan orang tuanya." },
  { id: 7,  judul: "Interstellar",          tahun: 2014, genre: "Fiksi Ilmiah", negara: "Amerika Serikat", durasi: 169, skor: 8.8, c1: "#14202e", c2: "#e8b73a", sinopsis: "Para astronaut melintasi lubang cacing untuk mencari planet baru bagi umat manusia." },
  { id: 8,  judul: "The Godfather",         tahun: 1972, genre: "Kriminal",     negara: "Amerika Serikat", durasi: 175, skor: 9.3, c1: "#1a1410", c2: "#a3261e", sinopsis: "Patriark keluarga mafia mewariskan kekuasaan kepada putra bungsunya yang awalnya enggan terlibat." },
  { id: 9,  judul: "Your Name",             tahun: 2016, genre: "Animasi",      negara: "Jepang",          durasi: 106, skor: 8.7, c1: "#3b5a9d", c2: "#f08aa0", sinopsis: "Dua remaja yang tak saling kenal tiba-tiba bertukar tubuh, lalu mencari satu sama lain." },
  { id: 10, judul: "Inception",             tahun: 2010, genre: "Fiksi Ilmiah", negara: "Amerika Serikat", durasi: 148, skor: 8.7, c1: "#2c3a44", c2: "#d97a2b", sinopsis: "Pencuri ide menyusup ke dalam mimpi untuk menanamkan satu gagasan ke benak targetnya." },
  { id: 11, judul: "Habibie & Ainun",       tahun: 2012, genre: "Drama",        negara: "Indonesia",       durasi: 118, skor: 7.6, c1: "#6e4a2a", c2: "#e9d9a8", sinopsis: "Kisah cinta dan perjalanan hidup B.J. Habibie bersama istrinya, Ainun." },
  { id: 12, judul: "Whiplash",              tahun: 2014, genre: "Drama",        negara: "Amerika Serikat", durasi: 107, skor: 8.6, c1: "#3d1f12", c2: "#e0a33a", sinopsis: "Drummer muda dipaksa melampaui batas oleh instruktur jazz yang keras dan tak kenal kompromi." }
];

/* ---------- Helper ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function slug(teks) {
  return teks.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function posterHTML(f) {
  return `
    <div class="poster" style="--c1:${f.c1};--c2:${f.c2};--sudut:${(f.id * 37) % 180}deg">
      <img class="p-gambar" src="img/${slug(f.judul)}.jpg" alt="Poster film ${f.judul}" loading="lazy"
           onload="this.parentElement.classList.add('ada-gambar')" onerror="this.remove()">
      <span class="p-tahun">${f.tahun}</span>
      <span class="p-judul">${f.judul}</span>
    </div>`;
}

function simpanLokal(key, nilai) { try { localStorage.setItem(key, JSON.stringify(nilai)); } catch (e) { /* abaikan */ } }
function bacaLokal(key, awal)   { try { return JSON.parse(localStorage.getItem(key)) ?? awal; } catch (e) { return awal; } }

/* 1. MODE JAM MALAM (night mode)*/
const htmlEl   = document.documentElement;
const temaBtn  = $("#tema-btn");

function terapkanTema(tema) {
  if (tema === "malam") htmlEl.setAttribute("data-tema", "malam");
  else htmlEl.removeAttribute("data-tema");
  if (temaBtn) {
    const malam = tema === "malam";
    $("#tema-ikon").textContent = malam ? "☀" : "☾";
    $("#tema-teks").textContent = malam ? "Lampu Nyala" : "Jam Malam";
    temaBtn.setAttribute("aria-pressed", String(malam));
  }
}
terapkanTema(bacaLokal("tema", "terang"));

if (temaBtn) {
  temaBtn.addEventListener("click", () => {
    const berikut = htmlEl.getAttribute("data-tema") === "malam" ? "terang" : "malam";
    terapkanTema(berikut);
    simpanLokal("tema", berikut);
  });
}

/* 2. MENU HAMBURGER*/
const burger = $("#burger");
const menu   = $("#menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const buka = menu.classList.toggle("buka");
    burger.setAttribute("aria-expanded", String(buka));
    burger.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
  });
  // tutup menu setelah link diklik
  $$(".nav-link", menu).forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("buka");
    burger.setAttribute("aria-expanded", "false");
  }));
}

/*3. WATCHLIST (dipakai di semua halaman untuk badge)*/
let watchlist = bacaLokal("watchlist", []);

function perbaruiBadge() {
  const badge = $("#badge-watch");
  if (badge) badge.textContent = watchlist.length;
}
perbaruiBadge();

/*4. HALAMAN INDEX — hanya jalan jika elemennya ada*/
const gridEl = $("#grid");

if (gridEl) {
  const cariEl   = $("#cari");
  const urutEl   = $("#urut");
  const chipsEl  = $("#chips");
  const hasilEl  = $("#hasil");
  const kosongEl = $("#kosong");
  const gridWatch = $("#grid-watch");
  const watchKosong = $("#watch-kosong");
  const btnKosongkan = $("#btn-kosongkan");
  const dialog = $("#detail");
  const detailIsi = $("#detail-isi");

  let genreAktif = "Semua";

  /* --- Statistik hero --- */
  const genres = [...new Set(films.map(f => f.genre))].sort();
  $("#stat-film").textContent = films.length;
  $("#stat-genre").textContent = genres.length;
  $("#stat-rata").textContent = (films.reduce((n, f) => n + f.skor, 0) / films.length).toFixed(1);
  $("#nomor-karcis").textContent = String(Math.floor(Math.random() * 9000) + 1000);

  /* --- Pita film berjalan --- */
  const teksPita = films.map(f => `★ ${f.judul.toUpperCase()} `).join("");
  $("#pita-isi").textContent = teksPita + teksPita; // digandakan agar loop mulus

  /* --- Chip genre --- */
  ["Semua", ...genres].forEach(g => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (g === "Semua" ? " aktif" : "");
    b.textContent = g;
    b.addEventListener("click", () => {
      genreAktif = g;
      $$(".chip", chipsEl).forEach(c => c.classList.toggle("aktif", c === b));
      renderKatalog();
    });
    chipsEl.appendChild(b);
  });

  /* --- Buat satu karcis --- */
  function buatKarcis(f, indeks = 0) {
    const tersimpan = watchlist.includes(f.id);
    const el = document.createElement("article");
    el.className = "karcis";
    el.style.animationDelay = `${Math.min(indeks, 12) * 40}ms`;
    el.tabIndex = 0;
    el.setAttribute("aria-label", `${f.judul}, ${f.tahun}`);
    el.innerHTML = `
      ${posterHTML(f)}
      <div class="stub">
        <h3>${f.judul}</h3>
        <p class="meta">${f.genre} · ${f.negara} · ${f.durasi} mnt</p>
        <div class="stub-bawah">
          <span class="skor">${f.skor.toFixed(1)} <small>/10</small></span>
          <button type="button" class="btn-simpan${tersimpan ? " tersimpan" : ""}" data-id="${f.id}">
            ${tersimpan ? "✓ Tersimpan" : "+ Simpan"}
          </button>
        </div>
      </div>`;

    el.addEventListener("click", e => {
      if (e.target.closest(".btn-simpan")) return;
      bukaDetail(f);
    });
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" && e.target === el) bukaDetail(f);
    });
    $(".btn-simpan", el).addEventListener("click", () => toggleWatch(f.id));
    return el;
  }

  /* --- Render katalog (cari + filter + urut) --- */
  function renderKatalog() {
    const kata = cariEl.value.trim().toLowerCase();
    let daftar = films.filter(f =>
      (genreAktif === "Semua" || f.genre === genreAktif) &&
      (f.judul.toLowerCase().includes(kata) || f.negara.toLowerCase().includes(kata))
    );

    const urut = urutEl.value;
    daftar.sort((a, b) => {
      if (urut === "skor")       return b.skor - a.skor;
      if (urut === "tahun-baru") return b.tahun - a.tahun;
      if (urut === "tahun-lama") return a.tahun - b.tahun;
      return a.judul.localeCompare(b.judul);
    });

    gridEl.replaceChildren(...daftar.map(buatKarcis));
    kosongEl.hidden = daftar.length > 0;
    hasilEl.textContent = `Menampilkan ${daftar.length} dari ${films.length} film`;
  }

  /* --- Render watchlist --- */
  function renderWatch() {
    const daftar = films.filter(f => watchlist.includes(f.id));
    gridWatch.replaceChildren(...daftar.map(buatKarcis));
    watchKosong.hidden = daftar.length > 0;
    btnKosongkan.hidden = daftar.length === 0;
    perbaruiBadge();
  }

  function toggleWatch(id) {
    watchlist = watchlist.includes(id) ? watchlist.filter(x => x !== id) : [...watchlist, id];
    simpanLokal("watchlist", watchlist);
    renderKatalog();
    renderWatch();
    if (dialog.open) isiDetailTombol(id);
  }

  btnKosongkan.addEventListener("click", () => {
    if (confirm("Kosongkan seluruh daftar tonton?")) {
      watchlist = [];
      simpanLokal("watchlist", watchlist);
      renderKatalog();
      renderWatch();
    }
  });

  /* --- Dialog detail --- */
  let filmDetail = null;

  function isiDetailTombol(id) {
    const tombol = $("#detail-simpan");
    if (!tombol || filmDetail?.id !== id) return;
    const ada = watchlist.includes(id);
    tombol.textContent = ada ? "✓ Ada di watchlist" : "+ Simpan ke watchlist";
  }

  function bukaDetail(f) {
    filmDetail = f;
    detailIsi.innerHTML = `
      <div class="detail-grid">
        ${posterHTML(f)}
        <div class="detail-teks">
          <h2>${f.judul}</h2>
          <p>${f.sinopsis}</p>
          <dl>
            <dt>Genre</dt><dd>${f.genre}</dd>
            <dt>Tahun</dt><dd>${f.tahun}</dd>
            <dt>Negara</dt><dd>${f.negara}</dd>
            <dt>Durasi</dt><dd>${f.durasi} menit</dd>
            <dt>Skor saya</dt><dd>${f.skor.toFixed(1)} / 10</dd>
          </dl>
          <button type="button" id="detail-simpan" class="btn btn-merah"></button>
        </div>
      </div>`;
    isiDetailTombol(f.id);
    $("#detail-simpan").addEventListener("click", () => toggleWatch(f.id));
    dialog.showModal();
  }

  // klik di luar dialog = tutup
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  /* --- Acak film --- */
  $("#btn-acak").addEventListener("click", () => {
    bukaDetail(films[Math.floor(Math.random() * films.length)]);
  });

  /* --- Event cari & urut --- */
  cariEl.addEventListener("input", renderKatalog);
  urutEl.addEventListener("change", renderKatalog);

  /* --- Tandai link nav sesuai section yang sedang dilihat --- */
  const navLinks = $$(".nav-link").filter(a => a.getAttribute("href").includes("#"));
  const pengamat = new IntersectionObserver(entri => {
    entri.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle("aktif", a.getAttribute("href").endsWith("#" + e.target.id)));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => pengamat.observe(s));

  renderKatalog();
  renderWatch();
}

/*5. HALAMAN PROFIL — hanya jalan jika elemennya ada*/
// Kartu yang bisa dibalik
$$(".balik").forEach(k => k.addEventListener("click", () => k.classList.toggle("terbalik")));

// Form kotak saran
const formSaran = $("#form-saran");

if (formSaran) {
  const papan = $("#papan");
  const kolom = [
    { id: "s-nama",   err: "e-nama",   cek: v => v.length >= 2  || "Nama minimal 2 karakter." },
    { id: "s-judul",  err: "e-judul",  cek: v => v.length >= 1  || "Judul film wajib diisi." },
    { id: "s-alasan", err: "e-alasan", cek: v => v.length >= 10 || "Alasan minimal 10 karakter." }
  ];

  // muat saran tersimpan
  let saran = bacaLokal("saran", []);
  function renderSaran() {
    if (saran.length === 0) {
      papan.innerHTML = '<li class="papan-kosong">Belum ada saran. Jadilah yang pertama!</li>';
      return;
    }
    papan.replaceChildren(...saran.map(s => {
      const li = document.createElement("li");
      const judul = document.createElement("strong");
      judul.textContent = s.judul;
      const alasan = document.createElement("p");
      alasan.textContent = s.alasan;
      const oleh = document.createElement("small");
      oleh.textContent = `— ${s.nama}`;
      li.append(judul, alasan, oleh);
      return li;
    }));
  }
  renderSaran();

  formSaran.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;
    const nilai = {};

    kolom.forEach(k => {
      const input = document.getElementById(k.id);
      const hasil = k.cek(input.value.trim());
      document.getElementById(k.err).textContent = hasil === true ? "" : hasil;
      if (hasil !== true) valid = false;
      nilai[k.id] = input.value.trim();
    });

    if (!valid) return;

    saran.unshift({ nama: nilai["s-nama"], judul: nilai["s-judul"], alasan: nilai["s-alasan"] });
    saran = saran.slice(0, 8);
    simpanLokal("saran", saran);
    renderSaran();
    formSaran.reset();
  });
}
