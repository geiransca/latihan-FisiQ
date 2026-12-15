// Ambil identitas siswa & kelas dari localStorage
const savedUser = localStorage.getItem("fisiq_user") || "Siswa SMA";
const savedKelas = localStorage.getItem("fisiq_kelas") || "XI-Mipa1";

// Tampilkan profil user beserta kelasnya di header & banner
const nameDisplay = document.getElementById("user-name-display");
const roleDisplay = document.getElementById("user-role-display");
const avatarDisplay = document.getElementById("user-avatar");
const greetingEl = document.getElementById("welcome-greeting");
const badgeKelasHero = document.getElementById("badge-kelas-hero");

if (nameDisplay) nameDisplay.textContent = savedUser;
if (roleDisplay) roleDisplay.textContent = savedKelas;
if (avatarDisplay) avatarDisplay.textContent = savedUser.charAt(0).toUpperCase();
if (greetingEl) greetingEl.textContent = `Halo, ${savedUser} (${savedKelas})!`;
if (badgeKelasHero) badgeKelasHero.textContent = `🎓 KELAS ${savedKelas.toUpperCase()} • FISIKA SMA`;

// Tampilkan nilai quiz terakhir jika ada
const lastGrade = localStorage.getItem("fisiq_last_grade");
const statGradeEl = document.getElementById("stat-last-grade");
if (statGradeEl) {
    statGradeEl.textContent = lastGrade ? `${lastGrade} / 100` : "Belum dikerjakan";
}

// Tombol Keluar kembali ke halaman login index.html
const logoutBtn = document.getElementById("btn-logout");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("fisiq_user");
        localStorage.removeItem("fisiq_kelas");
        localStorage.removeItem("fisiq_role");
        localStorage.removeItem("fisiq_role_key");
        window.location.href = "index.html";
    });
}

let pertemuanTerpilih = 1;

// Fungsi memilih Pertemuan 1, 2, atau 3 dan memperbarui link Materi, E-LKPD, & Quiz
function pilihPertemuan(nomor) {
    pertemuanTerpilih = nomor;

    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-p-${n}`);
        if (btn) {
            if (n === nomor) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    });

    const titleEl = document.getElementById("meeting-title");
    const descEl = document.getElementById("meeting-desc");
    const statusBadge = document.getElementById("meeting-status-badge");

    if (nomor === 1) {
        if (statusBadge) statusBadge.textContent = "PERTEMUAN 1 • AKTIF";
        if (titleEl) titleEl.textContent = "Pertemuan 1: Tekanan Hidrostatis & Prinsip Archimedes";
        if (descEl) descEl.textContent = "Pelajari konsep tekanan hidrostatis, Hukum Pokok Hidrostatis, serta gaya apung Archimedes melalui bahan ajar PDF, E-LKPD interaktif, dan tantangan Quiz.";
    } else if (nomor === 2) {
        if (statusBadge) statusBadge.textContent = "PERTEMUAN 2 • AKTIF";
        if (titleEl) titleEl.textContent = "Pertemuan 2: Materi & Evaluasi Lanjutan";
        if (descEl) descEl.textContent = "Akses bahan ajar, E-LKPD, dan tantangan Quiz untuk Pertemuan 2.";
    } else {
        if (statusBadge) statusBadge.textContent = "PERTEMUAN 3 • AKTIF";
        if (titleEl) titleEl.textContent = "Pertemuan 3: Materi & Evaluasi Pendalaman";
        if (descEl) descEl.textContent = "Akses bahan ajar, E-LKPD, dan tantangan Quiz untuk Pertemuan 3.";
    }

    const linkMateri = document.getElementById("link-materi");
    const linkLkpd = document.getElementById("link-lkpd");
    const linkQuiz = document.getElementById("link-quiz");

    if (linkMateri) linkMateri.href = `materi.html?pertemuan=${nomor}`;
    if (linkLkpd) linkLkpd.href = `lkpd.html?pertemuan=${nomor}`;
    if (linkQuiz) linkQuiz.href = `quiz.html?pertemuan=${nomor}`;
}

// Navigasi pasti menuju materi.html, lkpd.html, atau quiz.html sesuai pertemuan aktif
function bukaMenuPertemuan(event, halamanTujuan) {
    if (event) event.preventDefault();
    localStorage.setItem("fisiq_pertemuan_aktif", pertemuanTerpilih);
    window.location.href = `${halamanTujuan}?pertemuan=${pertemuanTerpilih}`;
}

pilihPertemuan(1);