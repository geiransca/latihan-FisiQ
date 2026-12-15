const guruName = localStorage.getItem("fisiq_user") || "Geisha Kirana Sofa";
document.getElementById("guru-name-display").textContent = guruName;
document.getElementById("guru-greeting").textContent = `Selamat Datang, ${guruName}!`;
document.getElementById("guru-avatar").textContent = guruName.charAt(0).toUpperCase();

let filterLKPDAktif = "E-LKPD Pertemuan 1";
let filterQuizAktif = "Quiz Pertemuan 1";

document.getElementById("btn-logout").addEventListener("click", () => {
    localStorage.removeItem("fisiq_user");
    localStorage.removeItem("fisiq_kelas");
    localStorage.removeItem("fisiq_role");
    localStorage.removeItem("fisiq_role_key");
    window.location.href = "index.html";
});

function bukaTabGuru(namaTab) {
    ["siswa", "lkpd", "quiz"].forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        const panel = document.getElementById(`panel-${t}`);
        if (t === namaTab) {
            btn.classList.add("active");
            panel.classList.remove("hidden");
        } else {
            btn.classList.remove("active");
            panel.classList.add("hidden");
        }
    });
}

function pilihFilterLKPD(namaPaketLKPD) {
    filterLKPDAktif = namaPaketLKPD;
    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-filter-lkpd-${n}`);
        if (`E-LKPD Pertemuan ${n}` === namaPaketLKPD) {
            btn.style.background = "#FACC15";
            btn.style.color = "#1E293B";
        } else {
            btn.style.background = "#E2E8F0";
            btn.style.color = "#475569";
        }
    });
    renderSemuaPanel();
}

function pilihFilterQuiz(namaPaketQuiz) {
    filterQuizAktif = namaPaketQuiz;
    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-filter-quiz-${n}`);
        if (`Quiz Pertemuan ${n}` === namaPaketQuiz) {
            btn.style.background = "#FACC15";
            btn.style.color = "#1E293B";
        } else {
            btn.style.background = "#E2E8F0";
            btn.style.color = "#475569";
        }
    });
    document.getElementById("sheet-formula-text").textContent = `=REKAP_QUIZ_FISIQ("${namaPaketQuiz}", "Kelas", "P1:P10", "Skor", "Waktu")`;
    renderSemuaPanel();
}

function formatWaktuRingkas(waktuAsli) {
    if (!waktuAsli) return "-";

    const petaBulan = {
        jan: "01", januari: "01",
        feb: "02", februari: "02",
        mar: "03", maret: "03",
        apr: "04", april: "04",
        mei: "05", may: "05",
        jun: "06", juni: "06",
        jul: "07", juli: "07",
        agu: "08", agt: "08", agustus: "08", aug: "08",
        sep: "09", sept: "09", september: "09",
        okt: "10", oktober: "10", oct: "10",
        nov: "11", november: "11",
        des: "12", desember: "12", dec: "12"
    };

    const matchTgl = waktuAsli.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
    const matchJam = waktuAsli.match(/(\d{1,2})[.:](\d{2})/);

    if (matchTgl && matchJam) {
        const dd = matchTgl[1].padStart(2, "0");
        const namaBln = matchTgl[2].toLowerCase();
        const mm = petaBulan[namaBln] || "01";
        const yy = matchTgl[3].slice(-2);
        const hh = matchJam[1].padStart(2, "0");
        const min = matchJam[2].padStart(2, "0");
        return `${hh}.${min}-${dd}-${mm}-${yy}`;
    }

    return waktuAsli;
}

function ekstrakJawabanPerNomor(itemQuiz) {
    const hasil = Array(10).fill("-");
    if (!itemQuiz.detailJawaban || !Array.isArray(itemQuiz.detailJawaban)) return hasil;

    itemQuiz.detailJawaban.forEach((teks, idx) => {
        if (idx >= 10) return;
        const status = teks.includes("Benar") ? "Benar" : "Salah";
        const matchOpsi = teks.match(/Memilih\s+([A-E])/i);
        if (matchOpsi) {
            hasil[idx] = `${matchOpsi[1]} (${status})`;
        } else if (teks.includes("Waktu Habis")) {
            hasil[idx] = `Kosong (Salah)`;
        } else {
            hasil[idx] = status;
        }
    });
    return hasil;
}

function renderSemuaPanel() {
    const daftarSiswa = JSON.parse(localStorage.getItem("fisiq_siswa_bergabung")) || [];
    const rekapNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const filterKelas = document.getElementById("filter-kelas-guru")?.value || "semua";

    const siswaTampil = filterKelas === "semua"
        ? daftarSiswa
        : daftarSiswa.filter(s => (s.kelas || "XI-Mipa1") === filterKelas);

    const dataLKPDSemua = rekapNilai.filter(item => item.jenis.toLowerCase().includes("lkpd"));
    const dataLKPDTampil = dataLKPDSemua.filter(item => item.jenis === filterLKPDAktif);

    const dataQuizSemua = rekapNilai.filter(item => item.jenis.toLowerCase().includes("quiz"));
    const dataQuizTampil = dataQuizSemua.filter(item => item.jenis === filterQuizAktif);

    document.getElementById("stat-total-siswa").textContent = `${daftarSiswa.length} Peserta Didik`;
    document.getElementById("stat-total-lkpd").textContent = `${dataLKPDSemua.length} Lembar (P1 • P2 • P3)`;
    document.getElementById("stat-total-quiz").textContent = `${dataQuizSemua.length} Hasil (P1 • P2 • P3)`;

    // 1. Render Daftar Siswa Bergabung
    const tbodySiswa = document.getElementById("tbody-siswa");
    if (siswaTampil.length === 0) {
        tbodySiswa.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#64748B;">Belum ada peserta didik pada filter kelas ini.</td></tr>`;
    } else {
        tbodySiswa.innerHTML = siswaTampil.map((s, idx) => {
            const kelasBadge = s.kelas || "XI-Mipa1";
            const sudahKerja = rekapNilai.some(r => r.nama.toLowerCase().includes(s.nama.toLowerCase()));
            return `
                <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${s.nama}</strong></td>
                    <td><span class="pill-predikat" style="background:#E0F2FE; color:#0284C7;">${kelasBadge}</span></td>
                    <td>${s.waktuGabung}</td>
                    <td>${s.terakhirAktif}</td>
                    <td><span class="pill-predikat">${sudahKerja ? "✅ Aktif Mengerjakan" : "🟢 Bergabung di Kelas"}</span></td>
                </tr>
            `;
        }).join("");
    }

    // 2. Render Rekap Jawaban E-LKPD
    const tbodyLKPD = document.getElementById("tbody-lkpd");
    if (dataLKPDTampil.length === 0) {
        tbodyLKPD.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#64748B; padding:18px;">Belum ada pengumpulan untuk <strong>${filterLKPDAktif}</strong>.</td></tr>`;
    } else {
        tbodyLKPD.innerHTML = dataLKPDTampil.map((item, idx) => {
            const indexAsli = rekapNilai.indexOf(item);
            const nilaiSaatIni = item.nilai === "-" ? "" : item.nilai;
            const kelasItem = item.kelas || "XI-Mipa1";
            return `
                <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${item.nama}</strong></td>
                    <td><span class="pill-predikat" style="background:#E0F2FE; color:#0284C7;">${kelasItem}</span></td>
                    <td>${item.waktu}</td>
                    <td>
                        <button class="btn-view-ans" onclick="lihatJawabanSiswa(${indexAsli})">
                            👁️ Periksa Semua Jawaban
                        </button>
                    </td>
                    <td>
                        <div style="display:flex; gap:6px; align-items:center;">
                            <input type="number" id="input-nilai-lkpd-${indexAsli}" value="${nilaiSaatIni}" min="0" max="100" placeholder="0-100"
                                style="width:74px; padding:6px 8px; border:1.5px solid #CBD5E1; border-radius:8px; font-weight:700;">
                            <button onclick="simpanNilaiLKPD(${indexAsli})"
                                style="background:#0284C7; color:#fff; border:none; padding:6px 12px; border-radius:8px; font-weight:700; font-size:0.78rem; cursor:pointer;">
                                Simpan
                            </button>
                        </div>
                    </td>
                    <td><span class="pill-predikat">${item.predikat}</span></td>
                </tr>
            `;
        }).join("");
    }

    // 3. Render Spreadsheet Quiz
    const tbodyQuiz = document.getElementById("tbody-quiz-sheet");
    if (dataQuizTampil.length === 0) {
        tbodyQuiz.innerHTML = `<tr><td colspan="15" style="text-align:center; color:#64748B; padding:18px;">Belum ada hasil pengerjaan untuk <strong>${filterQuizAktif}</strong>.</td></tr>`;
    } else {
        tbodyQuiz.innerHTML = dataQuizTampil.map((item, idx) => {
            const rowNumber = idx + 1;
            const kelasItem = item.kelas || "XI-Mipa1";
            const waktuRingkas = formatWaktuRingkas(item.waktu);
            const listP = ekstrakJawabanPerNomor(item);
            const selP = listP.map(jwb => {
                const isBenar = jwb.includes("Benar");
                const warna = jwb === "-" ? "#64748B" : (isBenar ? "#15803D" : "#B91C1C");
                return `<td style="white-space:nowrap; font-weight:600; color:${warna};">${jwb}</td>`;
            }).join("");

            return `
                <tr onclick="pilihSelSheet('O${rowNumber}', '=${item.nama.toUpperCase()} (${kelasItem}) • Skor: ${item.nilai} • Waktu: ${waktuRingkas}')">
                    <td class="row-num">${rowNumber}</td>
                    <td style="white-space:nowrap;"><strong>${item.nama}</strong></td>
                    <td style="white-space:nowrap; font-weight:600; color:#0284C7;">${kelasItem}</td>
                    ${selP}
                    <td class="num-cell" style="font-size:0.95rem;">${item.nilai}</td>
                    <td style="white-space:nowrap; font-weight:600; color:#475569;">${waktuRingkas}</td>
                </tr>
            `;
        }).join("");
    }
}

function simpanNilaiLKPD(indexAsli) {
    const inputEl = document.getElementById(`input-nilai-lkpd-${indexAsli}`);
    const nilaiBaru = Number(inputEl.value);

    if (inputEl.value === "" || isNaN(nilaiBaru) || nilaiBaru < 0 || nilaiBaru > 100) {
        alert("Masukkan nilai valid antara 0 sampai 100.");
        return;
    }

    const rekapNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    if (!rekapNilai[indexAsli]) return;

    let predikat = "Perlu Bimbingan";
    if (nilaiBaru >= 86) predikat = "Sangat Baik";
    else if (nilaiBaru >= 76) predikat = "Baik";
    else if (nilaiBaru >= 66) predikat = "Cukup";

    rekapNilai[indexAsli].nilai = nilaiBaru;
    rekapNilai[indexAsli].poin = nilaiBaru;
    rekapNilai[indexAsli].benar = "Sudah Dikoreksi Guru";
    rekapNilai[indexAsli].predikat = `${predikat} (${nilaiBaru})`;

    localStorage.setItem("fisiq_rekap_nilai", JSON.stringify(rekapNilai));
    renderSemuaPanel();
}

function pilihSelSheet(kodeSel, isiFormula) {
    document.getElementById("sheet-cell-ref").textContent = kodeSel;
    document.getElementById("sheet-formula-text").textContent = isiFormula;
}

function lihatJawabanSiswa(indexAsli) {
    const rekapNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const data = rekapNilai[indexAsli];
    if (!data) return;

    document.getElementById("modal-jwb-title").textContent = `Lembar Jawaban: ${data.nama} (${data.jenis})`;
    const bodyEl = document.getElementById("modal-jwb-body");

    if (data.jawabanTerstruktur && data.jawabanTerstruktur.length > 0) {
        bodyEl.innerHTML = data.jawabanTerstruktur.map(item => `
            <p>
                <strong style="color:#0284C7; display:block; margin-bottom:3px;">${item.bagian}</strong>
                <span>${item.jawaban}</span>
            </p>
        `).join("");
    } else if (data.detailJawaban && data.detailJawaban.length > 0) {
        bodyEl.innerHTML = data.detailJawaban.map(baris => `<p>${baris}</p>`).join("");
    } else {
        bodyEl.innerHTML = `<p>Status: <strong>${data.predikat}</strong>.</p>`;
    }

    document.getElementById("modal-jawaban").classList.remove("hidden");
}

function tutupModalJawaban() {
    document.getElementById("modal-jawaban").classList.add("hidden");
}

function hapusDataSiswa() {
    if (confirm("Hapus daftar hadir siswa yang tercatat di browser ini?")) {
        localStorage.removeItem("fisiq_siswa_bergabung");
        renderSemuaPanel();
    }
}

// Reset data E-LKPD atau Quiz sesuai pertemuan yang sedang aktif dibuka
function resetRekapEvaluasi(tipe) {
    const targetPaket = tipe === "lkpd" ? filterLKPDAktif : filterQuizAktif;
    const rekapNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const jumlahTarget = rekapNilai.filter(item => item.jenis === targetPaket).length;

    if (jumlahTarget === 0) {
        alert(`Data ${targetPaket} sudah kosong.`);
        return;
    }

    const konfirmasi = confirm(
        `Yakin ingin mereset (menghapus) semua ${jumlahTarget} data ${targetPaket}?\n\nTindakan ini hanya menghapus data ${targetPaket} dan tidak menghapus data pertemuan lainnya.`
    );

    if (konfirmasi) {
        const sisaData = rekapNilai.filter(item => item.jenis !== targetPaket);
        localStorage.setItem("fisiq_rekap_nilai", JSON.stringify(sisaData));
        if (tipe === "quiz") {
            localStorage.removeItem("fisiq_last_grade");
        }
        renderSemuaPanel();
    }
}

function unduhSpreadsheet(tipe) {
    const rekapNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const targetPaket = tipe === "lkpd" ? filterLKPDAktif : filterQuizAktif;
    const dataEkspor = rekapNilai.filter(item => item.jenis === targetPaket);

    if (dataEkspor.length === 0) {
        alert(`Belum ada data untuk ${targetPaket}.`);
        return;
    }

    let csv = "sep=,\n";

    if (tipe === "quiz") {
        csv += "No,Nama,Kelas,Pertemuan,P1,P2,P3,P4,P5,P6,P7,P8,P9,P10,Skor,Waktu Pengisian\n";
        dataEkspor.forEach((row, i) => {
            const namaClean = (row.nama || "").replace(/"/g, '""');
            const kelasClean = (row.kelas || "XI-Mipa1").replace(/"/g, '""');
            const pCols = ekstrakJawabanPerNomor(row).map(p => `"${p}"`).join(",");
            const waktuSingkat = formatWaktuRingkas(row.waktu);
            csv += `${i + 1},"${namaClean}","${kelasClean}","${row.jenis}",${pCols},${row.nilai},"${waktuSingkat}"\n`;
        });
    } else {
        csv += "No,Nama Siswa / Kelompok,Kelas,Pertemuan,No Pertanyaan,Pertanyaan / Bagian LKPD,Jawaban Siswa,Nilai Koreksi Guru\n";
        dataEkspor.forEach((row, i) => {
            const namaClean = (row.nama || "").replace(/"/g, '""');
            const kelasClean = (row.kelas || "XI-Mipa1").replace(/"/g, '""');
            const nilaiGuru = row.nilai === "-" ? "Belum Dinilai" : row.nilai;

            if (row.jawabanTerstruktur && row.jawabanTerstruktur.length > 0) {
                row.jawabanTerstruktur.forEach((itemJwb, jIdx) => {
                    const tanyaClean = (itemJwb.bagian || "").replace(/"/g, '""').replace(/\n/g, " ");
                    const jawabClean = (itemJwb.jawaban || "").replace(/"/g, '""').replace(/\n/g, " ");
                    const kolomNo = jIdx === 0 ? (i + 1) : "";
                    const kolomNama = jIdx === 0 ? `"${namaClean}"` : `""`;
                    const kolomKelas = jIdx === 0 ? `"${kelasClean}"` : `""`;
                    const kolomModul = jIdx === 0 ? `"${row.jenis}"` : `""`;
                    const kolomNilai = jIdx === 0 ? `"${nilaiGuru}"` : `""`;

                    csv += `${kolomNo},${kolomNama},${kolomKelas},${kolomModul},${jIdx + 1},"${tanyaClean}","${jawabClean}",${kolomNilai}\n`;
                });
                csv += ",,,,,,,\n";
            } else {
                csv += `${i + 1},"${namaClean}","${kelasClean}","${row.jenis}",1,"Rekap Umum","${row.predikat}","${nilaiGuru}"\n`;
            }
        });
    }

    const namaFileAman = targetPaket.replace(/\s+/g, "_");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Rekap_${namaFileAman}_FisiQ.csv`;
    link.click();
}

renderSemuaPanel();