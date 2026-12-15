// Ambil identitas siswa & kelas dari localStorage
const savedUser = localStorage.getItem("fisiq_user") || "Siswa SMA";
const savedKelas = localStorage.getItem("fisiq_kelas") || "XI-Mipa1";

const nameEl = document.getElementById("user-name-display");
const roleEl = document.getElementById("user-role-display");
const avatarEl = document.getElementById("user-avatar");

if (nameEl) nameEl.textContent = savedUser;
if (roleEl) roleEl.textContent = savedKelas;
if (avatarEl) avatarEl.textContent = savedUser.charAt(0).toUpperCase();

// Fungsi memilih Pertemuan 1, 2, atau 3 pada halaman Materi
function pilihMateri(nomor) {
    // Sinkronkan status aktif pada tombol Pertemuan 1, 2, 3 (mendukung berbagai variasi ID tombol)
    [1, 2, 3].forEach(n => {
        const kemungkinanIdBtn = [
            `btn-materi-${n}`,
            `btn-m-${n}`,
            `tab-materi-${n}`
        ];
        kemungkinanIdBtn.forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                if (n === nomor) btn.classList.add("active");
                else btn.classList.remove("active");
            }
        });
    });

    // Jika tombol memakai class .tab-btn atau .meeting-btn tanpa ID standar, sinkronkan berdasarkan urutannya
    const grupTombol = document.querySelectorAll(".pertemuan-tabs .tab-btn, .meeting-selector .meeting-btn");
    if (grupTombol.length >= 3) {
        grupTombol.forEach((btn, idx) => {
            if (idx + 1 === nomor) btn.classList.add("active");
            else btn.classList.remove("active");
        });
    }

    // Cari wadah utama konten materi di materi.html
    const container =
        document.getElementById("materi-content") ||
        document.getElementById("materi-container") ||
        document.getElementById("material-container") ||
        document.getElementById("content-container") ||
        document.querySelector(".card-panel:not(.hero-banner)") ||
        document.querySelector("main > section:last-of-type");

    if (!container) return;

    if (nomor === 1) {
        container.innerHTML = `
            <div class="ws-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px; padding-bottom:14px; border-bottom:2px solid #E0F2FE;">
                <div>
                    <span style="display:inline-block; background:#FACC15; color:#1E293B; font-size:0.75rem; font-weight:700; padding:4px 12px; border-radius:50px; margin-bottom:6px;">
                        📚 BAHAN AJAR PERTEMUAN 1 • ${savedKelas}
                    </span>
                    <h2 style="font-size:1.35rem; color:#0284C7; margin:0;">Tekanan Hidrostatis & Prinsip Archimedes</h2>
                </div>
                <a href="materi-pertemuan1.pdf" download style="background:#0284C7; color:#FFFFFF; text-decoration:none; padding:10px 18px; border-radius:12px; font-weight:700; font-size:0.85rem;">
                    📥 Unduh Modul PDF
                </a>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px; margin-bottom:22px;">
                <div style="background:#F0F9FF; border:2px solid #BAE6FD; border-radius:18px; padding:18px;">
                    <h3 style="font-size:1.02rem; color:#0284C7; margin-bottom:8px;">💧 1. Tekanan Hidrostatis & Mutlak</h3>
                    <p style="font-size:0.86rem; color:#475569; margin-bottom:10px;">Tekanan zat cair diam pada kedalaman tertentu akibat gaya gravitasi:</p>
                    <div style="background:#FFFFFF; border:1.5px dashed #38BDF8; padding:10px; border-radius:10px; font-weight:700; color:#1E293B; font-size:0.88rem; margin-bottom:10px; text-align:center;">
                        P<sub>h</sub> = ρ · g · h &nbsp;|&nbsp; P<sub>mutlak</sub> = P<sub>0</sub> + P<sub>h</sub>
                    </div>
                    <ul style="font-size:0.83rem; color:#475569; padding-left:18px; line-height:1.5;">
                        <li><strong>ρ</strong> = massa jenis zat cair (kg/m³)</li>
                        <li><strong>g</strong> = percepatan gravitasi (m/s²)</li>
                        <li><strong>h</strong> = kedalaman dari permukaan air (m)</li>
                    </ul>
                </div>

                <div style="background:#FFFBEB; border:2px solid #FDE68A; border-radius:18px; padding:18px;">
                    <h3 style="font-size:1.02rem; color:#B45309; margin-bottom:8px;">⚖️ 2. Hukum Pokok Hidrostatis</h3>
                    <p style="font-size:0.86rem; color:#475569; margin-bottom:10px;">Titik pada satu bidang datar dalam satu jenis zat cair diam memiliki tekanan sama besar:</p>
                    <div style="background:#FFFFFF; border:1.5px dashed #FACC15; padding:10px; border-radius:10px; font-weight:700; color:#1E293B; font-size:0.88rem; margin-bottom:10px; text-align:center;">
                        P<sub>1</sub> = P<sub>2</sub> &nbsp;➔&nbsp; ρ<sub>1</sub> · h<sub>1</sub> = ρ<sub>2</sub> · h<sub>2</sub>
                    </div>
                    <p style="font-size:0.83rem; color:#475569; line-height:1.5;">Diterapkan pada bejana berhubungan / pipa U untuk mengukur massa jenis fluida.</p>
                </div>

                <div style="background:#EFF6FF; border:2px solid #93C5FD; border-radius:18px; padding:18px;">
                    <h3 style="font-size:1.02rem; color:#1D4ED8; margin-bottom:8px;">🚢 3. Prinsip Archimedes</h3>
                    <p style="font-size:0.86rem; color:#475569; margin-bottom:10px;">Gaya ke atas pada benda di dalam fluida sama dengan berat fluida yang dipindahkan:</p>
                    <div style="background:#FFFFFF; border:1.5px dashed #3B82F6; padding:10px; border-radius:10px; font-weight:700; color:#1E293B; font-size:0.88rem; margin-bottom:10px; text-align:center;">
                        F<sub>A</sub> = ρ<sub>f</sub> · g · V<sub>celup</sub> &nbsp;|&nbsp; W<sub>s</sub> = W<sub>u</sub> − F<sub>A</sub>
                    </div>
                    <ul style="font-size:0.83rem; color:#475569; padding-left:18px; line-height:1.5;">
                        <li><strong>Terapung:</strong> ρ<sub>benda</sub> &lt; ρ<sub>fluida</sub></li>
                        <li><strong>Melayang:</strong> ρ<sub>benda</sub> = ρ<sub>fluida</sub></li>
                        <li><strong>Tenggelam:</strong> ρ<sub>benda</sub> &gt; ρ<sub>fluida</sub></li>
                    </ul>
                </div>
            </div>

            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:18px; overflow:hidden; margin-bottom:20px;">
                <div style="background:#E0F2FE; padding:12px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <strong style="font-size:0.9rem; color:#0284C7;">📄 Pratinjau Modul Bahan Ajar (materi-pertemuan1.pdf)</strong>
                    <a href="materi-pertemuan1.pdf" target="_blank" style="background:#FFFFFF; color:#0284C7; text-decoration:none; padding:6px 14px; border-radius:8px; font-weight:700; font-size:0.8rem;">
                        Buka Layar Penuh ↗
                    </a>
                </div>
                <iframe src="materi-pertemuan1.pdf" style="width:100%; height:480px; border:none; display:block;" title="Materi Pertemuan 1"></iframe>
            </div>

            <div style="background:#FEF9C3; border:2px solid #FACC15; border-radius:16px; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <strong style="font-size:0.9rem; color:#1E293B;">Sudah selesai membaca materi Pertemuan 1? Lanjutkan ke latihan:</strong>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="lkpd.html?pertemuan=1" style="background:#0284C7; color:#FFFFFF; text-decoration:none; padding:9px 16px; border-radius:10px; font-weight:700; font-size:0.84rem;">📝 Kerjakan E-LKPD 1</a>
                    <a href="quiz.html?pertemuan=1" style="background:#1E293B; color:#FACC15; text-decoration:none; padding:9px 16px; border-radius:10px; font-weight:700; font-size:0.84rem;">⚡ Mulai Quiz 1</a>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px; padding-bottom:14px; border-bottom:2px solid #E0F2FE;">
                <div>
                    <span style="display:inline-block; background:#FACC15; color:#1E293B; font-size:0.75rem; font-weight:700; padding:4px 12px; border-radius:50px; margin-bottom:6px;">
                        📚 BAHAN AJAR PERTEMUAN ${nomor} • ${savedKelas}
                    </span>
                    <h2 style="font-size:1.35rem; color:#0284C7; margin:0;">Materi Pembelajaran Pertemuan ${nomor}</h2>
                </div>
            </div>

            <div style="background:#F0F9FF; border:2px solid #BAE6FD; border-radius:18px; padding:22px; margin-bottom:18px;">
                <h3 style="font-size:1.05rem; color:#0284C7; margin-bottom:8px;">📌 Ruang Bahan Ajar Pertemuan ${nomor}</h3>
                <p style="font-size:0.9rem; color:#475569; line-height:1.6;">
                    Halaman materi untuk <strong>Pertemuan ${nomor}</strong> sudah aktif dan siap diisi modul PDF maupun ringkasan konsep. 
                    Kamu juga dapat langsung melanjutkan ke E-LKPD atau Quiz Pertemuan ${nomor} melalui tombol di bawah ini.
                </p>
            </div>

            <div style="background:#FEF9C3; border:2px solid #FACC15; border-radius:16px; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <strong style="font-size:0.9rem; color:#1E293B;">Lanjutkan ke aktivitas Pertemuan ${nomor}:</strong>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="lkpd.html?pertemuan=${nomor}" style="background:#0284C7; color:#FFFFFF; text-decoration:none; padding:9px 16px; border-radius:10px; font-weight:700; font-size:0.84rem;">📝 Buka E-LKPD ${nomor}</a>
                    <a href="quiz.html?pertemuan=${nomor}" style="background:#1E293B; color:#FACC15; text-decoration:none; padding:9px 16px; border-radius:10px; font-weight:700; font-size:0.84rem;">⚡ Buka Quiz ${nomor}</a>
                </div>
            </div>
        `;
    }
}

// Buka otomatis pertemuan yang dipilih dari Beranda (?pertemuan=1, 2, atau 3)
const urlParamsMateri = new URLSearchParams(window.location.search);
const pMateri = Number(urlParamsMateri.get("pertemuan")) || Number(localStorage.getItem("fisiq_pertemuan_aktif")) || 1;
pilihMateri(pMateri);