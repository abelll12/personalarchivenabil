// Isi link WhatsApp di sini, format https://wa.me/60XXXXXXXXX
const WHATSAPP_URL = "https://wa.me/60146150257";
// Gambar kekal untuk Gallery: {title:"", category:"Memories", image:"images/nama.jpeg"}
const PHOTOS = window.SAVED_PHOTOS || [];
const $ = (s) => document.querySelector(s);

function sahkan(laman, soalan) { if (confirm(soalan)) location.href = laman; }
function salinEmel() {
  navigator.clipboard.writeText("komikersbil08@gmail.com")
    .then(() => alert("E-mel telah disalin!"), () => alert("Tidak dapat menyalin. E-mel: komikersbil08@gmail.com"));
}
function masa() { const d = new Date(); $("#masa").textContent = d.toLocaleDateString("ms-MY") + " " + d.toLocaleTimeString("ms-MY"); }
masa(); setInterval(masa, 1000);
document.querySelectorAll(".yr").forEach((e) => (e.textContent = new Date().getFullYear()));
document.querySelectorAll("[data-wa]").forEach((a) => {
  if (WHATSAPP_URL) a.href = WHATSAPP_URL;
  else a.onclick = (e) => { e.preventDefault(); alert("Link WhatsApp belum ditetapkan. Username: m_nblll0"); };
});
$("#menu").onclick = (e) => e.target.setAttribute("aria-expanded", $("header nav").classList.toggle("open"));
addEventListener("scroll", () => ($("#top").hidden = scrollY < 500));
$("#top").onclick = () => scrollTo({ top: 0 });
const fb = $("#feedback");
if (fb) fb.onsubmit = (e) => { e.preventDefault(); fb.reset(); $("#ok").textContent = "Terima kasih! (Demo: mesej tidak dihantar.)"; };

// ===== Tukar bahasa (BM / EN). Teks baharu: tambah pasangan [BM, EN] di sini =====
const WORDS = [["Baca lagi", "Read more"], ["Pelajar diploma dari Gombak yang sentiasa mahu belajar dan berkembang.", "A diploma student from Gombak who is keen to learn and grow."], ["Kemahiran Saya", "My Skills"], ["Projek Saya", "My Projects"], ["Hobi Saya", "My Hobbies"], ["Galeri Saya", "My Gallery"], ["Koleksi Game Saya", "My Gaming Collection"], ["Alat dan kebolehan yang saya guna.", "Tools and abilities I work with."], ["Hasil yang saya bina.", "Things I have built."], ["Apa saya buat waktu lapang.", "What I do off the clock."], ["Gambar dan kenangan.", "Photos and memories."], ["Arkib game peribadi.", "A personal game archive."], ["Pembangunan Web", "Web Development"], ["Pengaturcaraan", "Programming"], ["Reka Bentuk Kreatif", "Creative Design"], ["Projek Akademik", "Academic Projects"], ["Teknologi digunakan", "Technologies used"], ["Trek 07", "Track 07"], ["Trek 08", "Track 08"], ["Teman semasa berehat dan bekerja.", "Company for resting and working."], ["Belajar teknologi baharu dan meneroka software.", "Learning new technologies and exploring software."], ["DUNIA SAYA.", "THE WORLD OF ME."], ["Koleksi kemahiran, minat, pengalaman dan perjalanan peribadi saya.", "A collection of my skills, interests, experiences and personal journey."], ["Sentiasa belajar, terus berkembang, dan menjadi versi diri yang lebih baik.", "Always learning, constantly evolving, and becoming a better version of myself."], ["Trek 06", "Track 06"], ["Penyuntingan", "Editing"], ["Memotong, menyusun dan memberi warna sehingga cerita itu terasa hidup.", "Cutting, arranging and colouring until the story feels alive."], ["Minat", "Interests"], ["Teknologi", "Technology"], ["Muzik", "Music"], ["Kreativiti Digital", "Digital Creativity"], ["Matlamat Peribadi", "Personal Goals"], ["Meningkatkan kemahiran teknikal", "Improve my technical skills"], ["Meluaskan pengetahuan", "Expand my knowledge"], ["Menambah pengalaman kerja", "Gain more work experience"], ["Membangunkan diri secara profesional", "Develop myself professionally"], ["Kemahiran Teknikal", "Technical Skills"], ["Asas Pembangunan Web", "Basic Web Development"], ["Kebolehan Menyesuaikan Diri", "Adaptability"], ["Pemikiran Kritis", "Critical Thinking"], ["Teliti", "Attention to Detail"], ["Tahap Kemahiran", "Skill Proficiency"], ["Belum diisi", "To be filled in"], ["Subjek", "Subject"], ["Rating", "Rating"], ["Isi Google Form", "Open Google Form"], ["Link Google Form belum ditetapkan.", "The Google Form link has not been set yet."], ["Congkak tradisional: lawan komputer atau dua pemain.", "Traditional congkak: play the computer or a friend."], ["Menu Utama", "Main Menu"], ["Tentang Saya", "About Me"], ["Kemahiran", "Skills"], ["Projek", "Projects"], ["Hobi", "Hobbies"], ["Galeri", "Gallery"], ["Koleksi Game", "Gaming Collection"], ["Hubungi Saya", "Contact Me"], ["Hubungi", "Get in Touch"], ["Isu 001 · Gombak", "Issue 001 · Gombak"], ["Isu 001: Arkib Peribadi", "Issue 001: Personal Archive"], ["Pelajar Diploma Teknologi Maklumat", "Diploma in Information Technology Student"], ["Saya seorang yang bertanggungjawab dan rajin bekerja, cepat menyesuaikan diri, dan berminat menimba lebih banyak pengalaman.", "I am responsible and hardworking, quick to adapt, and keen to gain more experience."], ["Lihat Resume", "View Resume"], ["Tatal ↓", "Scroll ↓"], ["itu saya.", "that's me."], ["Dalam isu ini", "Inside this issue"], ["Bab 01", "Chapter 01"], ["Bab 02", "Chapter 02"], ["Bab 03", "Chapter 03"], ["Bab 04", "Chapter 04"], ["Bab 05", "Chapter 05"], ["Bab 06", "Chapter 06"], ["Bab 07", "Chapter 07"], ["nota ringkas", "liner notes"], ["Saya", "I am"], ["dari Gombak. Seorang individu yang bertanggungjawab dan rajin bekerja, berpengalaman dalam perkhidmatan pelanggan, operasi juruwang dan tugas gudang. Boleh bekerja dalam pasukan, cepat menyesuaikan diri dengan persekitaran baharu dan mampu mengendalikan tanggungjawab dengan baik. Berminat untuk menimba lebih banyak pengalaman kerja dan mengembangkan kemahiran profesional.", "from Gombak. A responsible and hardworking person with experience in customer service, cashier operations and warehouse work. I work well in a team, adapt quickly to new environments and handle responsibilities well. I am keen to gain more work experience and grow my professional skills."], ["Pengalaman Kerja", "Work Experience"], ["Pendidikan", "Education"], ["Bahasa", "Languages"], ["3 bulan", "3 months"], ["1 bulan", "1 month"], ["2026 - Sekarang", "2026 - Present"], ["Diploma Teknologi Maklumat (DIT)", "Diploma in Information Technology (DIT)"], ["Politeknik", "Polytechnic"], ["Bahasa Melayu", "Malay"], ["Penutur asal", "Native speaker"], ["Sederhana", "Intermediate"], ["senarai lagu", "the tracklist"], ["Aplikasi", "Applications"], ["Bahasa Pengaturcaraan", "Programming Languages"], ["Kemahiran Lain", "Other Skills"], ["Kerja Berpasukan", "Teamwork"], ["Kemahiran Komunikasi", "Communication Skills"], ["Pengurusan Masa", "Time Management"], ["Khidmat Pelanggan", "Customer Service"], ["Pengendalian Tunai", "Cash Handling"], ["Penyelesaian Masalah", "Problem Solving"], ["Cepat Belajar", "Fast Learner"], ["Mampu Mengendalikan Kerja Fizikal", "Ability to Handle Physical Tasks"], ["sisi A", "side A"], ["Website Resume Saya", "My Resume Website"], ["Website resume peribadi yang dibina menggunakan HTML, CSS dan JavaScript.", "A personal resume website built with HTML, CSS and JavaScript."], ["Lihat Projek", "View Project"], ["Fail Projek", "Project Files"], ["Tambah fail", "Add file"], ["Fail (kosongkan jika tidak diganti)", "File (leave empty to keep the current one)"], ["Fail disimpan dalam browser ini sahaja. Pelawat lain tidak akan nampak.", "Files are saved in this browser only. Other visitors will not see them."], ["Muat turun", "Download"], ["luar rekod", "off the record"], ["Trek 01", "Track 01"], ["Trek 02", "Track 02"], ["Trek 03", "Track 03"], ["Trek 04", "Track 04"], ["Trek 05", "Track 05"], ["Perfileman", "Filmography"], ["Fotografi", "Photography"], ["Permainan Video", "Gaming"], ["Mengumpul Koleksi", "Collecting"], ["Membaca", "Reading"], ["Cerita yang dirakam dalam gerak dan bunyi.", "Stories captured in motion and sound."], ["Menyimpan satu saat supaya boleh dilihat semula.", "Keeping a moment so it can be seen again."], ["Dunia lain untuk diterokai selepas hari yang panjang.", "Another world to explore after a long day."], ["Barang kecil, setiap satu ada cerita.", "Small things, each with a story."], ["Halaman demi halaman, ikut rentak sendiri.", "Page after page, at my own pace."], ["helaian kontak", "contact sheets"], ["Tambah gambar", "Add photo"], ["Kapsyen", "Caption"], ["Kategori", "Category"], ["Gambar (kosongkan jika tidak diganti)", "Image (leave empty to keep the current one)"], ["Semua", "All"], ["Peribadi", "Personal"], ["Kehidupan Harian", "Daily Life"], ["Kenangan", "Memories"], ["Detik Rawak", "Random Moments"], ["Tutup", "Close"], ["tekan mula", "press start"], ["Tangkap buah, elakkan bom. Terlepas buah atau kena bom, hilang satu nyawa.", "Catch the fruit, avoid the bombs. Miss a fruit or hit a bomb and you lose a life."], ["Main sekarang", "Play now"], ["Tambah game", "Add game"], ["Tajuk", "Title"], ["Genre", "Genre"], ["Platform", "Platform"], ["Penerangan", "Description"], ["Rating saya (1-10)", "My rating (1-10)"], ["Sedang dimain", "Playing"], ["Tamat", "Completed"], ["Senarai hajat", "Wishlist"], ["Status", "Status"], ["Pautan (https://)", "Link (https://)"], ["Cover", "Cover"], ["Screenshot (pilihan)", "Screenshots (optional)"], ["Laman game", "Game website"], ["Simpan", "Save"], ["Batal", "Cancel"], ["Edit", "Edit"], ["Padam", "Delete"], ["Belum ada apa-apa di sini. Tambah yang pertama di bawah.", "Nothing here yet. Add the first one below."], ["Prototaip: disimpan dalam browser ini sahaja (localStorage, ruang terhad). Untuk upload yang kekal dan boleh dilihat di semua peranti, perlukan database dan file storage di backend.", "Prototype: saved in this browser only (localStorage, limited space). Permanent uploads visible on all devices need a database and file storage backend."], ["tulis kepada saya", "write to me"], ["Telefon: 0146150257", "Phone: 0146150257"], ["Lokasi: Gombak", "Location: Gombak"], ["Salin E-mel", "Copy Email"], ["Tinggalkan Mesej", "Leave a Message"], ["Nama", "Name"], ["E-mel", "Email"], ["Mesej", "Message"], ["Hantar", "Submit"], ["Demo sahaja: mesej tidak dihantar. Penghantaran sebenar perlukan backend atau servis borang.", "Demo only: messages are not sent. Real delivery needs a backend or form service."], ["Pelajar Diploma Teknologi Maklumat dari Gombak. Ini arkib peribadi saya: kerja, hobi, gambar dan permainan.", "Information Technology diploma student from Gombak. This is my personal archive: work, hobbies, photos and games."], ["© 2026 Nabil. Isu 001: Arkib Peribadi.", "© 2026 Nabil. Issue 001: Personal Archive."], ["Menu", "Menu"], ["Kembali ke atas", "Back to top"], ["Adakah anda mahu melihat resume?", "Do you want to view the resume?"], ["Adakah anda mahu pergi ke Main Menu?", "Do you want to go to the Main Menu?"], ["E-mel telah disalin!", "Email copied!"], ["Padam item ini?", "Delete this item?"], ["Terima kasih! (Demo: mesej tidak dihantar.)", "Thank you! (Demo: message not sent.)"], ["Di luar kerja dan kelas, saya tertarik dengan falsafah eksistensialisme, psikologi manusia dan cerita yang mencabar pemikiran. Masa lapang saya diisi dengan muzik alternatif, filem, permainan indie, penyuntingan video dan pembangunan web.", "Outside work and class, I am drawn to existentialism, human psychology and stories that challenge the way I think. I spend my free time on alternative music, films, indie games, video editing and web development."]];
let lang = "ms";
try { lang = localStorage.getItem("nabil-lang") || "ms"; } catch (e) {}
const MAP = new Map();
WORDS.forEach((p) => p.forEach((w) => MAP.has(w) || MAP.set(w, p)));
function T(text) { const p = MAP.get(text.trim()); return p ? text.replace(text.trim(), () => p[lang === "en" ? 1 : 0]) : text; }
function translate() {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode()); ) {
    // jangan terjemah skrip atau teks yang ditaip pengguna
    if (n.parentElement.closest("script, textarea, .card h3, .card .desc")) continue;
    const next = T(n.data);
    if (next !== n.data) n.data = next;
  }
  document.documentElement.lang = lang;
  $("#lang").textContent = lang === "en" ? "BM" : "EN";
}
const ask = window.confirm.bind(window), tell = window.alert.bind(window);
window.confirm = (m) => ask(T(m));
window.alert = (m) => tell(T(m));
new MutationObserver(() => translate()).observe($("main"), { childList: true, subtree: true });
$("#lang").onclick = () => {
  lang = lang === "en" ? "ms" : "en";
  try { localStorage.setItem("nabil-lang", lang); } catch (e) {}
  translate();
};
translate();

const grid = $("[data-kind]");
if (grid) {
  const kind = grid.dataset.kind, games = kind === "games", key = "nabil-" + kind, group = games ? "genre" : "category";
  const form = $("#editor"), box = $("#box");
  let items = [], editing = null, filter = "Semua";
  const esc = (t) => String(t || "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

  const shrink = (file) => new Promise((ok, no) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = img.width * r; c.height = img.height * r;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = no; img.src = url;
  });
  const idb = new Promise((ok, no) => {
    const r = indexedDB.open("nabil-data", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  const save = async (next) => {
    try {
      const db = await idb;
      await new Promise((ok, no) => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(next, key); t.oncomplete = ok; t.onabort = no; });
      items = next; return true;
    } catch (e) { alert("Tidak dapat simpan. Ruang browser mungkin penuh."); return false; }
  };
  const ready = (async () => {
    try {
      const db = await idb;
      const saved = await new Promise((ok, no) => { const r = db.transaction("kv").objectStore("kv").get(key); r.onsuccess = () => ok(r.result); r.onerror = no; });
      if (saved) items = saved;
      else {
        const old = JSON.parse(localStorage.getItem(key)) || [];
        items = old;
        if (old.length && await save(old)) localStorage.removeItem(key);
      }
    } catch (e) {}
    draw();
  })();
  function draw() {
    const all = (games ? [] : PHOTOS.filter((p) => !items.some((i) => i.id === p.id)).map((p) => ({ ...p, fixed: true }))).concat(items);
    const groups = ["Semua", ...new Set((games ? [] : ["Personal", "Photography", "Daily Life", "Memories", "Random Moments"]).concat(all.map((i) => i[group])))];
    if (!groups.includes(filter)) filter = "Semua";
    $(".filters").innerHTML = groups.map((g) => `<button class="${g === filter ? "on" : ""}" data-g="${esc(g)}" aria-pressed="${g === filter}">${esc(games ? g : g === "Semua" ? "All" : g)}${games ? "" : ` (${g === "Semua" ? all.length : all.filter((i) => i[group] === g).length})`}</button>`).join("");
    if (!games) $("#total").textContent = all.length + " photographs archived";
    grid.innerHTML = all.filter((i) => filter === "Semua" || i[group] === filter).map((i) => `
      <article class="card" data-id="${i.id || ""}">
        ${!i.image ? "" : games ? `<img src="${esc(i.image)}" alt="${esc(i.title)}">` : `<button type="button" class="shot" aria-label="View ${esc(i.title)}"><img src="${esc(i.image)}" alt="${esc(i.title)}" loading="lazy" decoding="async" data-title="${esc(i.title)}" data-caption="${esc(i.caption || "Caption not added yet")}" data-meta="${esc([i.date || "Date not added", i.category, i.location].filter(Boolean).join(" · "))}"><span><b>${esc(i.title)}</b>${esc(i.caption || "Caption not added yet")}</span></button>`}
        <h3>${esc(i.title)}</h3><p class="label">${esc(T(i[group] || ""))}${games ? " / " + esc(i.platform) + " / " + esc(i.status) : ""}</p>
        ${games ? `<p class="desc">${esc(i.desc)}</p>${i.rating ? `<p class="hand">${esc(i.rating)}/10</p>` : ""}
        <div class="shots">${(i.shots || []).map((s) => `<img src="${esc(s)}" alt="Screenshot">`).join("")}</div>
        ${/^https?:/.test(i.link) ? `<p><a href="${esc(i.link)}" target="_blank" rel="noopener">Laman game</a></p>` : ""}` : ""}
        ${i.fixed ? "" : `<button data-do="edit">Edit</button> <button data-do="del">Padam</button>`}
      </article>`).join("") || "<p>Belum ada apa-apa di sini. Tambah yang pertama di bawah.</p>";
  }
  $(".filters").onclick = (e) => { if (e.target.dataset.g) { filter = e.target.dataset.g; draw(); } };
  grid.onclick = async (e) => {
    const card = e.target.closest(".card"); if (!card) return;
    const item = items.find((i) => i.id == card.dataset.id), act = e.target.dataset.do;
    if (act === "del" && confirm("Padam item ini?") && await save(items.filter((i) => i !== item))) { if (editing === item.id) form.reset(); draw(); }
    else if (act === "edit") {
      editing = item.id;
      for (const el of form.elements) if (el.name && el.type !== "file") el.value = item[el.name] || "";
      $("details").open = true; form.scrollIntoView();
    } else if (box && e.target.closest(".shot")) {
      view(e.target.closest(".shot"));
    }
  };
  if (box) box.querySelector("button").onclick = () => box.close();
  const out = $("#export");
  if (out) out.onclick = async () => {
    await ready;
    const all = PHOTOS.filter((p) => !items.some((i) => i.id === p.id)).concat(items);
    if (!all.length) return alert("Tiada gambar untuk dieksport dalam browser ini.");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["window.SAVED_PHOTOS = " + JSON.stringify(all) + ";"], { type: "text/javascript" }));
    a.download = "photos-data.js"; a.click();
  };
  form.onreset = () => (editing = null);
  form.onsubmit = async (e) => {
    e.preventDefault();
    await ready;
    const old = items.find((i) => i.id === editing), item = { ...old, id: editing || Date.now() };
    try {
      for (const el of form.elements) {
        if (!el.name) continue;
        if (el.type !== "file") item[el.name] = el.value.trim();
        else if (el.files.length) {
          const data = await Promise.all([...el.files].slice(0, 3).map(shrink));
          item[el.name] = el.multiple ? data : data[0];
        }
      }
    } catch (err) { return alert("Fail gambar tidak dapat dibaca."); }
    if (!games && !item.image) return alert("Pilih satu gambar.");
    if (await save(old ? items.map((i) => (i === old ? item : i)) : [...items, item])) { form.reset(); filter = "Semua"; draw(); }
  };
}

// ===== Fail projek (IndexedDB) =====
const pform = $("#pform");
if (pform) {
  let db, list = [], editing = null;
  const store = (mode) => db.transaction("files", mode).objectStore("files");
  const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text || "", className: cls || "" });
  let cat = "All";
  const sift = () => {
    $("#files").querySelectorAll(".card").forEach((c) => (c.hidden = cat !== "All" && c.dataset.c !== cat));
    $("#cats").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.c === cat));
  };
  $("#cats").onclick = (e) => { if (e.target.dataset.c) { cat = e.target.dataset.c; sift(); } };
  const load = () => (store("readonly").getAll().onsuccess = (e) => {
    list = (window.SAVED_PROJECTS || []).filter((s) => !e.target.result.some((p) => p.id === s.id)).concat(e.target.result);
    $("#files").replaceChildren(...list.map((p) => {
      const card = el("article", "", "card"), link = el("a", "Muat turun", "btn"), edit = el("button", "Edit"), del = el("button", "Padam");
      link.href = p.file ? URL.createObjectURL(p.file) : p.data; link.download = p.name;
      edit.onclick = () => { editing = p; pform.title.value = p.title; pform.desc.value = p.desc; pform.tech.value = p.tech || ""; pform.category.value = p.category || "Web Development"; pform.closest("details").open = true; pform.scrollIntoView(); };
      del.onclick = () => { if (confirm("Padam item ini?")) store("readwrite").delete(p.id).onsuccess = () => { pform.reset(); load(); }; };
      card.dataset.c = p.category || "";
      card.append(el("h3", p.title), el("p", p.category, "label"), el("p", p.desc, "desc"), el("p", p.tech, "desc"), el("p", p.name, "label"), link, " ", ...(p.file ? [edit, " ", del] : []));
      return card;
    }));
    sift();
  });
  const open = indexedDB.open("nabil-projects", 1);
  open.onupgradeneeded = () => open.result.createObjectStore("files", { keyPath: "id" });
  open.onsuccess = () => { db = open.result; load(); };
  $("#pexport").onclick = () => {
    if (!list.length) return alert("Tiada fail untuk dieksport.");
    const read = (p) => !p.file ? p : new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok({ ...p, file: undefined, data: r.result }); r.onerror = no; r.readAsDataURL(p.file); });
    Promise.all(list.map(read)).then((all) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["window.SAVED_PROJECTS = " + JSON.stringify(all) + ";"], { type: "text/javascript" }));
      a.download = "projects-data.js"; a.click();
    });
  };
  pform.onreset = () => (editing = null);
  pform.onsubmit = (e) => {
    e.preventDefault();
    const file = pform.file.files[0] || (editing && editing.file);
    if (!db || !file) return alert("Pilih satu fail.");
    const req = store("readwrite").put({ id: editing ? editing.id : Date.now(), title: pform.title.value.trim(), desc: pform.desc.value.trim(), category: pform.category.value, tech: pform.tech.value.trim(), file, name: file.name || editing.name });
    req.onsuccess = () => { pform.reset(); load(); };
    req.transaction.onabort = () => alert("Tidak dapat simpan. Ruang browser mungkin penuh.");
  };
}

// ===== Google Form: tampal link form di sini =====
const FEEDBACK_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdNgwLSb5pvdHv6q_ck_T8BLp3hf0YYFy6IiGRImSaaS9Kf2w/viewform";
const gf = $("#gform");
if (gf) gf.onclick = () => FEEDBACK_FORM_URL ? window.open(FEEDBACK_FORM_URL, "_blank", "noopener") : alert("Link Google Form belum ditetapkan.");

// ===== Mod gelap =====
const theme = document.createElement("button");
theme.id = "theme"; theme.type = "button"; $("#lang").before(theme);
const setTheme = (dark) => { document.body.classList.toggle("night", dark); theme.textContent = dark ? "☀ Light" : "☾ Dark"; };
let night = false;
try { night = localStorage.getItem("nabil-theme") === "dark"; } catch (e) {}
setTheme(night);
theme.onclick = () => { night = !night; setTheme(night); try { localStorage.setItem("nabil-theme", night ? "dark" : "light"); } catch (e) {} };

// ===== Kursor khas (desktop sahaja) =====
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const dot = document.createElement("div"); dot.id = "cursor"; document.body.append(dot);
  let x = -50, y = -50, cx = -50, cy = -50;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    // dialog terbuka berada di lapisan atas, jadi guna kursor biasa
    const modal = e.target.closest("dialog");
    dot.hidden = !!modal;
    const hit = e.target.closest(".arc figure, .photos .shot, .feature img, .feature .btn, .previews a");
    dot.textContent = !hit ? "" : hit.matches("img") ? "VIEW" : hit.matches(".btn") ? "OPEN" : "EXPLORE";
    dot.classList.toggle("tag", !!hit);
    dot.classList.toggle("big", !!e.target.closest("a, button, img, input, select, textarea, summary, .card, .row"));
    document.documentElement.classList.toggle("has-cursor", !modal);
  });
  addEventListener("pointerdown", () => dot.classList.add("press"));
  addEventListener("pointerup", () => dot.classList.remove("press"));
  (function follow() { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; dot.style.translate = cx + "px " + cy + "px"; requestAnimationFrame(follow); })();
}

// ===== Bar kemajuan tatal =====
const prog = document.createElement("div"); prog.id = "progress"; document.body.append(prog);
const setProg = () => { const m = document.documentElement.scrollHeight - innerHeight; prog.style.scale = (m > 0 ? scrollY / m : 0) + " 1"; };
addEventListener("scroll", setProg, { passive: true }); addEventListener("resize", setProg); setProg();

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// ===== Reveal berperingkat =====
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll(".rv").forEach((el) => { el.style.transitionDelay = ([...el.parentElement.children].indexOf(el) % 4) * 90 + "ms"; el.classList.add("pre"); io.observe(el); });
}
// ===== Animasi alu-aluan (homepage, sekali setiap sesi) =====
if ($(".cover") && !calm) {
  let seen = false;
  try { seen = sessionStorage.getItem("nabil-intro"); sessionStorage.setItem("nabil-intro", "1"); } catch (e) {}
  if (!seen) {
    const w = document.createElement("div"); w.id = "welcome";
    w.innerHTML = '<p class="w1">' + [..."WELCOME TO MY WORLD."].map((c, i) => `<span style="animation-delay:${i * 40}ms">${c === " " ? "&nbsp;" : c}</span>`).join("") + '</p><p class="w2">MUHAMMAD NABIL<small>PERSONAL ARCHIVE — ISSUE 002</small></p>';
    document.body.append(w);
    const done = () => w.remove();
    w.onclick = done; setTimeout(done, 3200);
  }
}


// ===== Menu skrin penuh + jam Malaysia =====
{
  const items = [["index","Home"],["about","About Me"],["skills","Skills & Tools"],["projects","Projects"],["hobbies","Hobbies & Interests"],["gallery","Gallery"],["gaming","Gaming Collection"],["contact","Contact Me"]];
  const here = (location.pathname.split("/").pop() || "index").replace(".html", "") || "index";
  const menu = document.createElement("dialog");
  menu.id = "overlay"; menu.setAttribute("aria-label", "Site navigation");
  menu.innerHTML = '<div class="ov-top"><p class="label">NABIL — Issue 002</p><button type="button" class="ov-close">Close ✕</button></div><nav><ol>' +
    items.map(([f, n], i) => `<li style="--i:${i}"><a href="${f}.html"${f === here ? ' aria-current="page"' : ""}><small>${String(i + 1).padStart(2, "0")} —</small> ${n}</a></li>`).join("") +
    '</ol></nav><div class="ov-clock"><time></time><span></span><small>Kuala Lumpur, Malaysia</small></div>';
  document.body.append(menu);
  const btn = $("#menu"), time = menu.querySelector("time"), date = menu.querySelector(".ov-clock span");
  const zone = { timeZone: "Asia/Kuala_Lumpur" };
  const tick = () => {
    const now = new Date();
    time.textContent = now.toLocaleTimeString("en-GB", zone);
    date.textContent = now.toLocaleDateString("en-GB", { ...zone, weekday: "long", day: "numeric", month: "long", year: "numeric" });
  };
  let timer;
  btn.onclick = () => { tick(); timer = setInterval(tick, 1000); menu.showModal(); btn.setAttribute("aria-expanded", "true"); document.documentElement.classList.add("lock"); };
  menu.addEventListener("close", () => { clearInterval(timer); btn.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("lock"); });
  menu.querySelector(".ov-close").onclick = () => menu.close();
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => {
    menu.close();
    if (a.hasAttribute("aria-current")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }
  }));
  document.documentElement.classList.add("js-menu");
}
// ===== Parallax hero =====
if ($(".mast") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("scroll", () => {
    if (scrollY > innerHeight * 1.5) return;
    $(".mast").style.translate = "0 " + scrollY * 0.12 + "px";
    $(".cover .art").style.translate = "0 " + scrollY * -0.06 + "px";
  }, { passive: true });
}
// ===== Kaunter lawatan (Supabase) =====
{
  const cfg = window.SUPABASE || {}, ready = !!(cfg.url && cfg.key);
  const api = async (path, opt = {}) => {
    const headers = { apikey: cfg.key, "Content-Type": "application/json", ...(cfg.key.startsWith("eyJ") ? { Authorization: "Bearer " + cfg.key } : {}) };
    const r = await fetch(cfg.url.replace(/\/$/, "") + "/rest/v1/" + path, { ...opt, headers, signal: AbortSignal.timeout?.(10000) });
    const body = await r.text();
    if (!r.ok) throw new Error(body);
    return body ? JSON.parse(body) : null;
  };
  // Kaunter: dikira sekali setiap sesi
  const counter = document.createElement("p"); counter.className = "visits";
  counter.innerHTML = '<span class="label">Total visits</span><b role="status">Loading…</b>';
  ($("footer .colophon") || $("footer")).append(counter);
  const total = counter.querySelector("b");
  if (!ready) total.textContent = "Not connected yet";
  else {
    let seen = false;
    try { seen = !!sessionStorage.getItem("nabil-visit"); sessionStorage.setItem("nabil-visit", "1"); } catch (e) {}
    api("rpc/count_visit", { method: "POST", body: JSON.stringify({ add_visit: !seen }) })
      .then((n) => (total.textContent = Number(n).toLocaleString("en-GB")))
      .catch(() => { total.textContent = "Unavailable"; try { if (!seen) sessionStorage.removeItem("nabil-visit"); } catch (e) {} });
  }
}

// ===== Paparan penuh Memory Archive =====
function view(start) {
  const box = $("#box"), img = box.querySelector("img");
  const list = [...document.querySelectorAll(".photos .shot img")];
  let at = list.indexOf(start.querySelector("img")), x = null;
  const show = (n) => {
    at = (n + list.length) % list.length;
    const d = list[at].dataset;
    img.src = list[at].src; img.alt = d.title;
    box.querySelector("h2").textContent = d.title;
    box.querySelector(".cap").textContent = d.caption;
    box.querySelector(".meta").textContent = d.meta + " · " + (at + 1) + "/" + list.length;
    img.animate?.([{ opacity: 0 }, { opacity: 1 }], 300);
  };
  box.querySelector(".prev").onclick = () => show(at - 1);
  box.querySelector(".next").onclick = () => show(at + 1);
  box.querySelector(".shut").onclick = () => box.close();
  box.onkeydown = (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); };
  box.ontouchstart = (e) => (x = e.touches.length === 1 ? e.touches[0].clientX : null);
  box.ontouchend = (e) => { if (x === null) return; const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); };
  box.onclose = () => document.documentElement.classList.remove("lock");
  show(at); box.showModal(); document.documentElement.classList.add("lock");
}

// ===== Pengalaman membaca =====
{
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Fade keluar sebelum pindah halaman
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (still || !a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
    if (!/^[\w-]+\.html(#[\w-]*)?$/.test(a.getAttribute("href"))) return;
    e.preventDefault(); document.body.classList.add("leaving");
    setTimeout(() => (location.href = a.href), 220);
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));

  // Masa membaca
  const note = document.createElement("p"); note.className = "label readtime";
  const after = $(".cover .issue"), head = $("main .head");
  if (after) after.after(note); else if (head) head.append(note);
  const count = () => {
    const words = $("main").innerText.trim().split(/\s+/).length;
    note.textContent = "Estimated reading time: " + Math.max(1, Math.ceil(words / 200)) + " min";
  };
  setTimeout(count, 600);

  // Penutup majalah
  const end = document.createElement("div"); end.className = "colophon";
  end.innerHTML = "<b>NABIL</b><span>THE WORLD OF ME.</span><hr><span>END OF ISSUE 002</span><em>THANK YOU FOR READING.</em>";
  $("footer").append(end);

  // Reveal teks, imej dan kumpulan
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add("in"); io.unobserve(target);
      if (target !== end) setTimeout(() => { target.classList.remove("sr"); target.style.transitionDelay = ""; }, 1100);
    }), { threshold: 0.1 });
    document.querySelectorAll("main section:not(.cover):not(.head) :is(h2,.lead,.ph,.row,.tags li,.apps figure,.toc li,.previews a,.cards article)").forEach((el) => {
      el.classList.add("sr"); el.style.transitionDelay = ([...el.parentElement.children].indexOf(el) % 4) * 80 + "ms"; io.observe(el);
    });
    end.classList.add("wait"); io.observe(end);
  }
}


// ===== Muzik latar terapung =====
{
  const get = (k, d) => { try { return sessionStorage.getItem("bgm-" + k) ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { sessionStorage.setItem("bgm-" + k, v); } catch (e) {} };
  // SENARAI LAGU: tukar title (tajuk) dan artist (penyanyi) di sini
  const SONGS = [
    { file: "lagu-01.mp3", title: "Panasea", artist: "Rumah Sakit" },
    { file: "lagu-02.mp3", title: "I’m with You", artist: "Avril Lavigne" },
    { file: "lagu-03.mp3", title: "Decode", artist: "Paramore" },
    { file: "lagu-04.mp3", title: "No Surprises", artist: "Radiohead" },
    { file: "lagu-05.mp3", title: "The Winner Takes It All", artist: "ABBA" },
    { file: "lagu-06.mp3", title: "The Only Exception", artist: "Paramore" },
    { file: "lagu-07.mp3", title: "Still Into You", artist: "Paramore" },
    { file: "lagu-08.mp3", title: "Merry Christmas, Please Don’t Call", artist: "Bleachers" },
    { file: "lagu-09.mp3", title: "Duniawi", artist: "Rumah Sakit" },
    { file: "lagu-10.mp3", title: "All I Ask", artist: "Adele" },
    { file: "lagu-11.mp3", title: "Bintang di Surga", artist: "Peterpan" },
    { file: "lagu-12.mp3", title: "You’ll Find Lovers Like You and Me", artist: "Reality Club" },
    { file: "lagu-13.mp3", title: "Sandiwara Semu", artist: "Rumah Sakit" },
    { file: "lagu-14.mp3", title: "Girlfriend", artist: "Avril Lavigne" },
    { file: "lagu-15.mp3", title: "Mau Dibawa ke Mana", artist: "Armada" },
    { file: "lagu-16.mp3", title: "Playing God", artist: "Paramore" }
  ];
  const DIRS = ["assets/audio/", ""];
  let track = (+get("track", 0) || 0) % SONGS.length, dir = 0, failed = false, dragging = false, resume = +get("time", 0);
  const audio = new Audio(); audio.preload = "metadata";
  audio.volume = +get("vol", 0.4); audio.muted = get("muted", "0") === "1"; let mode = get("mode", "all"); audio.loop = mode === "song";

  const box = document.createElement("section"); box.id = "bgm"; box.setAttribute("aria-label", "Background music");
  box.innerHTML = '<button type="button" class="bgm-icon" aria-label="Open music player">♫</button><div class="bgm-panel">' +
    '<div class="bgm-head"><span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span><p class="label">Background music</p><button type="button" class="bgm-min" aria-label="Minimise music player">–</button></div>' +
    '<div class="bgm-art"><span>♫</span><img alt="" hidden></div><p class="label bgm-no"></p><p class="bgm-title"></p><p class="bgm-artist"></p><p class="bgm-status" role="status"></p>' +
    '<input type="range" class="bgm-seek" min="0" max="0" value="0" step="1" aria-label="Song position"><div class="bgm-time"><span>0:00</span><span>--:--</span></div>' +
    '<div class="bgm-row"><button type="button" class="bgm-prev" aria-label="Previous song">⏮</button><button type="button" class="bgm-play">Play</button><button type="button" class="bgm-next" aria-label="Next song">⏭</button></div>' +
    '<div class="bgm-vol"><button type="button" class="bgm-mute">Mute</button><input type="range" class="bgm-volume" min="0" max="1" step="0.01" aria-label="Volume"><output></output></div>' +
    '<div class="bgm-row"><button type="button" class="bgm-loop"></button><button type="button" class="bgm-toggle" aria-expanded="false">Senarai lagu</button></div>' +
    '<ol class="bgm-list" hidden></ol></div><button type="button" class="bgm-ask" hidden>Click to enable music</button>';
  document.body.append(box);
  const q = (s) => box.querySelector(s), play = q(".bgm-play"), mute = q(".bgm-mute"), loop = q(".bgm-loop"), vol = q(".bgm-volume"), seek = q(".bgm-seek"), ask = q(".bgm-ask"), list = q(".bgm-list"), toggle = q(".bgm-toggle");
  const [now, total] = box.querySelectorAll(".bgm-time span");
  const clock = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const fill = (el) => el.style.setProperty("--f", (el.max > 0 ? (el.value / el.max) * 100 : 0) + "%");
  const rows = SONGS.map((song, i) => {
    const li = document.createElement("li"), b = document.createElement("button"), t = document.createElement("b"), a = document.createElement("small");
    b.type = "button"; t.textContent = String(i + 1).padStart(2, "0") + ". " + song.title; a.textContent = song.artist; b.append(t, a);
    b.onclick = () => load(i, true); li.append(b); list.append(li); return b;
  });
  const paint = () => {
    const on = !audio.paused;
    box.classList.toggle("playing", on);
    play.textContent = on ? "Pause" : "Play";
    mute.textContent = audio.muted ? "Unmute" : "Mute";
    mute.setAttribute("aria-pressed", audio.muted); loop.textContent = "Repeat: " + mode; q(".bgm-next").disabled = mode === "off" && track === SONGS.length - 1;
    vol.value = audio.volume; fill(vol); q("output").textContent = Math.round(audio.volume * 100) + "%";
    q(".bgm-status").textContent = failed ? "Fail tidak dijumpai: " + SONGS[track].file : on ? (audio.muted ? "Playing (muted)" : "Now playing") : "Paused";
    if (on) ask.hidden = true;
  };
  const start = () => audio.play().then(() => dispatchEvent(new Event("bgm-play"))).catch((e) => { if (e.name === "NotAllowedError") ask.hidden = false; paint(); });
  const norm = (s) => s.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, "").replace(/[^a-z0-9]/g, "");
  const covers = [];
  const artwork = (n) => {
    const img = q(".bgm-art img");
    const put = (url) => { if (n !== track || !url) return; img.alt = "Album artwork: " + SONGS[n].title + " by " + SONGS[n].artist; img.onload = () => (img.hidden = false); img.src = url; };
    img.hidden = true; img.removeAttribute("src");
    if (covers[n] !== undefined) return put(covers[n]);
    const cb = "bgmArt" + n, s = document.createElement("script"), song = SONGS[n];
    window[cb] = (data) => {
      const hit = data.results.find((r) => norm(r.artistName) === norm(song.artist) && norm(r.trackName) === norm(song.title) && !/live|karaoke|remix/i.test(r.trackName + r.collectionName));
      covers[n] = hit ? hit.artworkUrl100.replace("100x100", "600x600") : "";
      put(covers[n]); s.remove();
    };
    s.onerror = () => s.remove();
    s.src = "https://itunes.apple.com/search?entity=song&limit=25&country=MY&term=" + encodeURIComponent(song.title + " " + song.artist) + "&callback=" + cb;
    document.body.append(s);
  };
  const show = () => {
    q(".bgm-no").textContent = String(track + 1).padStart(2, "0") + " / " + SONGS.length;
    artwork(track);
    q(".bgm-title").textContent = SONGS[track].title; q(".bgm-artist").textContent = SONGS[track].artist;
    rows.forEach((b, i) => b.setAttribute("aria-current", i === track));
    seek.max = 0; seek.value = 0; fill(seek); now.textContent = "0:00"; total.textContent = "--:--";
  };
  const load = (n, go) => {
    track = (n + SONGS.length) % SONGS.length; dir = 0; failed = false; resume = 0;
    set("track", track); set("time", 0); show(); audio.src = DIRS[dir] + SONGS[track].file;
    if (go) { set("want", "1"); start(); } else paint();
  };
  play.onclick = () => { if (audio.paused) { set("want", "1"); start(); } else { set("want", "0"); audio.pause(); } };
  ask.onclick = () => { set("want", "1"); ask.hidden = true; start(); };
  q(".bgm-prev").onclick = () => load(track - 1, !audio.paused);
  q(".bgm-next").onclick = () => load(track + 1, !audio.paused);
  mute.onclick = () => { audio.muted = !audio.muted; set("muted", audio.muted ? "1" : "0"); };
  loop.onclick = () => { mode = { all: "song", song: "off", off: "all" }[mode]; audio.loop = mode === "song"; set("mode", mode); paint(); };
  vol.oninput = () => { audio.volume = +vol.value; audio.muted = false; set("vol", vol.value); set("muted", "0"); };
  seek.oninput = () => { dragging = true; now.textContent = clock(+seek.value); fill(seek); };
  seek.onchange = () => { dragging = false; audio.currentTime = +seek.value; };
  const openList = (yes) => { list.hidden = !yes; toggle.setAttribute("aria-expanded", yes); set("list", yes ? "1" : "0"); };
  toggle.onclick = () => openList(list.hidden);
  const min = (yes) => { box.classList.toggle("min", yes); set("min", yes ? "1" : "0"); };
  q(".bgm-min").onclick = () => { min(true); q(".bgm-icon").focus(); };
  q(".bgm-icon").onclick = () => { min(false); play.focus(); };
  ["play", "pause", "volumechange"].forEach((n) => audio.addEventListener(n, paint));
  audio.addEventListener("ended", () => { if (mode === "off" && track === SONGS.length - 1) { set("want", "0"); paint(); } else load(track + 1, true); });
  audio.addEventListener("error", () => {
    if (++dir < DIRS.length) { audio.src = DIRS[dir] + SONGS[track].file; if (get("want", "1") === "1") start(); return; }
    failed = true; ask.hidden = true; paint();
  });
  audio.addEventListener("loadedmetadata", () => {
    seek.max = Math.floor(audio.duration); total.textContent = clock(audio.duration);
    if (resume && resume < audio.duration) audio.currentTime = resume;
    resume = 0; fill(seek);
  });
  const keep = () => { if (audio.readyState && !resume) set("time", audio.currentTime); };
  audio.addEventListener("timeupdate", () => { keep(); if (!dragging) { seek.value = Math.floor(audio.currentTime); now.textContent = clock(audio.currentTime); fill(seek); } });
  addEventListener("pagehide", keep);
  min(get("min", innerWidth < 700 ? "1" : "0") === "1");
  openList(get("list", "0") === "1");
  show(); audio.src = DIRS[dir] + SONGS[track].file; paint();
  if (get("want", "1") === "1") start();
}