const loginModal = document.getElementById("login-modal");
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
}

function bukaModalLogin(peranDefault = "siswa") {
    loginModal.classList.remove("hidden");
    pilihPeranModal(peranDefault);
}

function tutupModalLogin() {
    loginModal.classList.add("hidden");
}

function pilihPeranModal(peran) {
    const btnSiswa = document.getElementById("role-siswa");
    const btnGuru = document.getElementById("role-guru");
    const guruPinGroup = document.getElementById("guru-pin-group");
    const siswaKelasGroup = document.getElementById("siswa-kelas-group");
    const selectKelas = document.getElementById("siswa-kelas");
    const modalTitle = document.getElementById("modal-title");
    const modalSubtitle = document.getElementById("modal-subtitle");
    const labelUsername = document.getElementById("label-username");
    const inputUsername = document.getElementById("username");
    const btnSubmit = document.getElementById("btn-submit-text");

    if (peran === "guru") {
        btnGuru.classList.add("active");
        btnSiswa.classList.remove("active");
        guruPinGroup.classList.remove("hidden");
        siswaKelasGroup.classList.add("hidden");
        selectKelas.removeAttribute("required");

        modalTitle.textContent = "Masuk Dashboard Guru";
        modalSubtitle.textContent = "Akses rekap spreadsheet nilai Quiz & rincian jawaban E-LKPD.";
        labelUsername.textContent = "Nama Guru";
        inputUsername.value = "Geisha Kirana Sofa";
        inputUsername.placeholder = "Geisha Kirana Sofa";
        btnSubmit.textContent = "📊 Buka Dashboard Guru";
        btnSubmit.style.background = "linear-gradient(135deg, #FACC15, #EAB308)";
        btnSubmit.style.color = "#1E293B";
    } else {
        btnSiswa.classList.add("active");
        btnGuru.classList.remove("active");
        guruPinGroup.classList.add("hidden");
        siswaKelasGroup.classList.remove("hidden");
        selectKelas.setAttribute("required", "required");

        modalTitle.textContent = "Masuk ke Kelas Fisika";
        modalSubtitle.textContent = "Nama & kelasmu otomatis tercatat di daftar hadir Dashboard Guru.";
        labelUsername.textContent = "Nama Lengkap Siswa";
        inputUsername.value = "";
        inputUsername.placeholder = "Contoh: Nadia Putri";
        btnSubmit.textContent = "🚀 Masuk ke Beranda Siswa";
        btnSubmit.style.background = "linear-gradient(135deg, #3B82F6, #2563EB)";
        btnSubmit.style.color = "#FFFFFF";
    }
}

const loginForm = document.getElementById("form-login-fisiq");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const activeRole = document.querySelector(".role-btn.active");
        const roleKey = activeRole ? activeRole.dataset.role : "siswa";
        let namaUser = document.getElementById("username").value.trim();

        if (roleKey === "guru") {
            const pin = document.getElementById("guru-pin").value.trim();
            if (pin !== "123456") {
                alert("Kode Akses Guru salah! Masukkan kode akses: 123456");
                return;
            }
            if (!namaUser) namaUser = "Geisha Kirana Sofa";

            localStorage.setItem("fisiq_user", namaUser);
            localStorage.setItem("fisiq_role", "Guru Fisika");
            localStorage.setItem("fisiq_role_key", "guru");
            window.location.href = "dashboard-guru.html";
        } else {
            const kelasSiswa = document.getElementById("siswa-kelas").value;
            if (!namaUser) {
                alert("Silakan isi nama lengkapmu terlebih dahulu.");
                return;
            }
            if (!kelasSiswa) {
                alert("Silakan pilih kelasmu (XI-Mipa1 sampai XI-Mipa4).");
                return;
            }

            const daftarSiswa = JSON.parse(localStorage.getItem("fisiq_siswa_bergabung")) || [];
            const waktuGabung = new Date().toLocaleString("id-ID", {
                day: "2-digit", month: "short", year: "numeric",
                hour: "2-digit", minute: "2-digit"
            });

            const indexAda = daftarSiswa.findIndex(
                s => s.nama.toLowerCase() === namaUser.toLowerCase() && (s.kelas || "") === kelasSiswa
            );

            if (indexAda !== -1) {
                daftarSiswa[indexAda].terakhirAktif = waktuGabung;
                daftarSiswa[indexAda].jumlahLogin = (daftarSiswa[indexAda].jumlahLogin || 1) + 1;
            } else {
                daftarSiswa.unshift({
                    nama: namaUser,
                    kelas: kelasSiswa,
                    waktuGabung: waktuGabung,
                    terakhirAktif: waktuGabung,
                    jumlahLogin: 1
                });
            }
            localStorage.setItem("fisiq_siswa_bergabung", JSON.stringify(daftarSiswa));

            localStorage.setItem("fisiq_user", namaUser);
            localStorage.setItem("fisiq_kelas", kelasSiswa);
            localStorage.setItem("fisiq_role", `Siswa ${kelasSiswa}`);
            localStorage.setItem("fisiq_role_key", "siswa");
            window.location.href = "beranda.html";
        }
    });
}