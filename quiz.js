// Bank Soal Per Pertemuan (Pertemuan 1 berisi 10 soal Tekanan Hidrostatis & Prinsip Archimedes)
const bankSoalQuiz = {
    1: {
        judul: "Quiz Pertemuan 1: Tekanan Hidrostatis & Prinsip Archimedes",
        statusSiap: true,
        deskripsi: "Jawab 10 soal pilihan ganda secepat dan setepat mungkin! Skor kecepatan, bonus Streak, kelas, dan nilai akhirmu otomatis dikirim ke Dashboard Guru.",
        soal: [
            {
                q: "1. Seorang penyelam merasa tekanan air semakin besar ketika ia menyelam lebih jauh ke dasar laut. Faktor yang menyebabkan tekanan hidrostatis tersebut bertambah adalah ....",
                options: [
                    "Luas permukaan air",
                    "Kedalaman zat cair",
                    "Bentuk wadah",
                    "Warna zat cair",
                    "Volume wadah"
                ],
                answer: 1,
                explanation: "Kunci: B (Kedalaman zat cair). Tekanan hidrostatis berbanding lurus dengan kedalaman (Ph = ρ · g · h)."
            },
            {
                q: "2. Air laut memiliki tekanan hidrostatis lebih besar dibandingkan air tawar pada kedalaman yang sama. Hal ini dipengaruhi oleh perbedaan ....",
                options: [
                    "Kedalaman zat cair",
                    "Luas permukaan zat cair",
                    "Massa jenis zat cair",
                    "Bentuk dasar laut",
                    "Volume zat cair"
                ],
                answer: 2,
                explanation: "Kunci: C (Massa jenis zat cair). Air laut mengandung garam sehingga massa jenisnya lebih besar daripada air tawar."
            },
            {
                q: "3. Besarnya tekanan hidrostatis juga dipengaruhi oleh percepatan yang menyebabkan benda jatuh menuju permukaan Bumi. Percepatan tersebut disebut ....",
                options: [
                    "Percepatan sentripetal",
                    "Percepatan rata-rata",
                    "Percepatan gravitasi",
                    "Percepatan sudut",
                    "Percepatan linear"
                ],
                answer: 2,
                explanation: "Kunci: C (Percepatan gravitasi). Percepatan gravitasi Bumi (g) menentukan berat kolom fluida di atas titik ukur."
            },
            {
                q: "4. Sebuah botol berisi air diberi tiga lubang pada ketinggian berbeda, yaitu bagian atas, tengah, dan bawah. Ketika ketiga lubang dibuka, air dari lubang paling bawah memancar lebih jauh. Peristiwa tersebut terjadi karena tekanan hidrostatis pada lubang paling bawah ....",
                options: [
                    "Lebih kecil daripada lubang atas",
                    "Sama dengan lubang tengah",
                    "Tidak dipengaruhi kedalaman",
                    "Lebih besar daripada lubang lainnya",
                    "Tidak dipengaruhi massa jenis air"
                ],
                answer: 3,
                explanation: "Kunci: D (Lebih besar daripada lubang lainnya). Lubang paling bawah memiliki kedalaman paling besar dari permukaan air."
            },
            {
                q: "5. Sebuah jendela kaca akuarium memiliki luas permukaan 0,2 m². Bagian tengah jendela berada pada kedalaman 1,5 m dari permukaan air. Jika massa jenis air 1.000 kg/m³ dan percepatan gravitasi 10 m/s², besar gaya hidrostatis pada jendela tersebut adalah ....",
                options: [
                    "1.500 N",
                    "2.000 N",
                    "2.500 N",
                    "3.000 N",
                    "3.500 N"
                ],
                answer: 3,
                explanation: "Kunci: D (3.000 N). Ph = 1.000 × 10 × 1,5 = 15.000 Pa, maka F = Ph × A = 15.000 × 0,2 = 3.000 N."
            },
            {
                q: "6. Kapal yang terbuat dari baja dapat mengapung di permukaan laut karena adanya gaya ke atas yang diberikan oleh air. Gaya tersebut disebut ....",
                options: [
                    "Gaya gravitasi",
                    "Gaya gesek",
                    "Gaya apung",
                    "Gaya normal",
                    "Gaya pegas"
                ],
                answer: 2,
                explanation: "Kunci: C (Gaya apung). Sesuai Prinsip Archimedes, fluida memberikan gaya dorong ke atas sebesar berat fluida yang dipindahkan."
            },
            {
                q: "7. Sebuah kapal dapat berada di permukaan air tanpa tenggelam. Keadaan benda tersebut berdasarkan Prinsip Archimedes disebut ....",
                options: [
                    "Melayang",
                    "Terapung",
                    "Tenggelam",
                    "Tertekan",
                    "Terangkat"
                ],
                answer: 1,
                explanation: "Kunci: B (Terapung). Benda dikatakan terapung apabila sebagian volumenya berada di atas permukaan zat cair."
            },
            {
                q: "8. Kapal selam dapat berada di dalam air pada kedalaman tertentu tanpa naik ataupun turun. Keadaan tersebut disebut ....",
                options: [
                    "Terapung",
                    "Tenggelam",
                    "Melayang",
                    "Mengapung",
                    "Mengendap"
                ],
                answer: 2,
                explanation: "Kunci: C (Melayang). Terjadi saat gaya apung (FA) tepat sama dengan berat benda (W) dan massa jenis rata-rata benda sama dengan fluida."
            },
            {
                q: "9. Sebuah batu dijatuhkan ke dalam kolam dan bergerak menuju dasar kolam karena massa jenis batu lebih besar daripada massa jenis air. Keadaan benda tersebut disebut ....",
                options: [
                    "Terapung",
                    "Melayang",
                    "Mengapung",
                    "Tenggelam",
                    "Mengambang"
                ],
                answer: 3,
                explanation: "Kunci: D (Tenggelam). Karena ρ benda > ρ fluida, berat batu lebih besar daripada gaya apung sehingga bergerak ke dasar."
            },
            {
                q: "10. Sebuah batu memiliki berat 20 N ketika di udara. Ketika batu dicelupkan seluruhnya ke dalam air, gaya apung yang dialaminya sebesar 5 N. Berdasarkan Prinsip Archimedes, berat semu batu di dalam air adalah ....",
                options: [
                    "5 N",
                    "10 N",
                    "15 N",
                    "20 N",
                    "25 N"
                ],
                answer: 2,
                explanation: "Kunci: C (15 N). Berat semu Ws = W udara − FA = 20 N − 5 N = 15 N."
            }
        ]
    },
    2: {
        judul: "Quiz Pertemuan 2",
        statusSiap: false,
        deskripsi: "Soal evaluasi untuk Pertemuan 2 sedang disusun oleh guru dan akan segera diaktifkan di bagian ini.",
        soal: []
    },
    3: {
        judul: "Quiz Pertemuan 3",
        statusSiap: false,
        deskripsi: "Soal evaluasi untuk Pertemuan 3 sedang disusun oleh guru dan akan segera diaktifkan di bagian ini.",
        soal: []
    }
};

let pertemuanAktif = 1;
let questions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let correctAnswers = 0;
let timeLeft = 25;
let timerInterval = null;
let used5050 = false;
let used2x = false;
let doubleActive = false;
let riwayatJawabanQuiz = [];

// Kontrol Musik Backsound (backsoundlms.m4a) untuk Pertemuan 1 - 3
let musikAktif = true;
const bgmAudio = document.getElementById("bgm-quiz");

function putarBacksound() {
    if (!bgmAudio) return;
    bgmAudio.volume = 0.35;
    if (musikAktif) {
        bgmAudio.play().catch(() => {});
    }
}

function hentikanBacksound() {
    if (!bgmAudio) return;
    bgmAudio.pause();
    bgmAudio.currentTime = 0;
}

function toggleBacksound() {
    const btnBgm = document.getElementById("btn-toggle-bgm");
    musikAktif = !musikAktif;
    if (musikAktif) {
        btnBgm.textContent = "🔊 Musik: ON";
        if (!playScreen.classList.contains("hidden")) putarBacksound();
    } else {
        btnBgm.textContent = "🔇 Musik: OFF";
        if (bgmAudio) bgmAudio.pause();
    }
}

const lobbyScreen = document.getElementById("lobby-screen");
const playScreen = document.getElementById("play-screen");
const resultScreen = document.getElementById("result-screen");

function mainkanSuara(benar) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(benar ? 587.33 : 220, ctx.currentTime);
        if (benar) osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
}

function pilihPertemuanQuiz(nomor) {
    pertemuanAktif = nomor;

    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-quiz-${n}`);
        if (n === nomor) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    const paket = bankSoalQuiz[nomor];
    const detailBox = document.getElementById("lobby-detail-box");

    if (paket.statusSiap && paket.soal.length > 0) {
        detailBox.innerHTML = `
            <span class="badge-yellow">⚡ PERTEMUAN ${nomor} • ${paket.soal.length} SOAL PILIHAN GANDA</span>
            <h2>${paket.judul}</h2>
            <p>${paket.deskripsi}</p>

            <div class="rules-grid">
                <div class="rule-item">⏱️ <strong>25 Detik</strong><small>Timer kecepatan per soal</small></div>
                <div class="rule-item">🔥 <strong>Bonus Streak</strong><small>Jawaban beruntun = poin berlipat</small></div>
                <div class="rule-item">🃏 <strong>2 Power-Ups</strong><small>Bantuan 50:50 & 2x Poin</small></div>
            </div>

            <button class="btn-primary-big" onclick="mulaiQuiz()">🚀 Mulai Tantangan Sekarang</button>
        `;
    } else {
        detailBox.innerHTML = `
            <span class="badge-yellow">⏳ PERTEMUAN ${nomor}</span>
            <h2>${paket.judul}</h2>
            <p>${paket.deskripsi}</p>
        `;
    }
}

function mulaiQuiz() {
    const paket = bankSoalQuiz[pertemuanAktif];
    if (!paket.soal || paket.soal.length === 0) return;

    questions = paket.soal;
    currentIndex = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;
    correctAnswers = 0;
    used5050 = false;
    used2x = false;
    doubleActive = false;
    riwayatJawabanQuiz = [];

    document.getElementById("score-count").textContent = "0";
    document.getElementById("streak-count").textContent = "0";

    const btn50 = document.getElementById("btn-5050");
    const btn2x = document.getElementById("btn-2x");
    btn50.disabled = false;
    btn50.innerHTML = `✂️ 50:50 <small>(Hapus 2 salah)</small>`;
    btn2x.disabled = false;
    btn2x.innerHTML = `🚀 2x Poin <small>(Soal ini)</small>`;

    lobbyScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    playScreen.classList.remove("hidden");
    document.getElementById("hud-streak").classList.remove("hidden");
    document.getElementById("hud-score").classList.remove("hidden");

    putarBacksound();
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);
    timeLeft = 25;
    doubleActive = false;
    updateTimerUI();

    const currentQ = questions[currentIndex];
    document.getElementById("question-number").textContent = `Soal ${currentIndex + 1} / ${questions.length}`;
    document.getElementById("question-text").textContent = currentQ.q;
    document.getElementById("feedback-banner").classList.add("hidden");
    document.getElementById("multiplier-badge").textContent = streak >= 2 ? `🔥 Streak ${streak}x` : "1x Poin";

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D", "E"];
    currentQ.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = `wg-opt-card wg-color-${idx}`;
        btn.innerHTML = `<span class="wg-shape-badge">${letters[idx]}</span><span>${optText}</span>`;
        btn.onclick = () => checkAnswer(idx);
        optionsContainer.appendChild(btn);
    });

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerUI() {
    document.getElementById("timer-text").textContent = `⏱️ ${timeLeft}s`;
    const percent = (timeLeft / 25) * 100;
    document.getElementById("timer-bar").style.width = `${percent}%`;
}

function checkAnswer(selectedIndex) {
    clearInterval(timerInterval);
    const currentQ = questions[currentIndex];
    const allBtns = document.querySelectorAll(".wg-opt-card");
    allBtns.forEach(b => b.disabled = true);

    const banner = document.getElementById("feedback-banner");
    banner.classList.remove("hidden", "is-correct", "is-wrong");

    const hurufOpsi = ["A", "B", "C", "D", "E"];
    const statusTeks = selectedIndex === currentQ.answer
        ? "✅ Benar"
        : `❌ Salah (Kunci: ${hurufOpsi[currentQ.answer]})`;

    riwayatJawabanQuiz.push(
        `Soal ${currentIndex + 1}: Memilih ${hurufOpsi[selectedIndex]} (${currentQ.options[selectedIndex]}) — ${statusTeks}`
    );

    if (selectedIndex === currentQ.answer) {
        mainkanSuara(true);
        allBtns[selectedIndex].classList.add("correct");
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        correctAnswers++;

        const speedBonus = timeLeft * 4;
        const streakBonus = streak >= 2 ? streak * 25 : 0;
        let earned = 100 + speedBonus + streakBonus;
        if (doubleActive) earned *= 2;
        score += earned;

        banner.classList.add("is-correct");
        document.getElementById("feedback-emoji").textContent = streak >= 2 ? "🔥" : "🎉";
        document.getElementById("feedback-title").textContent = `Tepat Sekali! +${earned} Poin ${doubleActive ? "(2x Poin!)" : ""}`;
    } else {
        mainkanSuara(false);
        allBtns[selectedIndex].classList.add("wrong");
        allBtns[currentQ.answer].classList.add("correct");
        streak = 0;

        banner.classList.add("is-wrong");
        document.getElementById("feedback-emoji").textContent = "💡";
        document.getElementById("feedback-title").textContent = "Kurang Tepat! Streak ter-reset";
    }

    document.getElementById("feedback-explanation").textContent = currentQ.explanation;
    document.getElementById("score-count").textContent = score;
    document.getElementById("streak-count").textContent = streak;
}

function handleTimeout() {
    mainkanSuara(false);
    const currentQ = questions[currentIndex];
    const allBtns = document.querySelectorAll(".wg-opt-card");
    allBtns.forEach(b => b.disabled = true);
    allBtns[currentQ.answer].classList.add("correct");
    streak = 0;

    const hurufOpsi = ["A", "B", "C", "D", "E"];
    riwayatJawabanQuiz.push(
        `Soal ${currentIndex + 1}: Waktu Habis (Tidak menjawab) — ❌ Salah (Kunci: ${hurufOpsi[currentQ.answer]})`
    );

    const banner = document.getElementById("feedback-banner");
    banner.classList.remove("hidden", "is-correct");
    banner.classList.add("is-wrong");
    document.getElementById("feedback-emoji").textContent = "⏰";
    document.getElementById("feedback-title").textContent = "Waktu Habis!";
    document.getElementById("feedback-explanation").textContent = currentQ.explanation;
    document.getElementById("streak-count").textContent = streak;
}

function gunakan5050() {
    if (used5050) return;
    used5050 = true;
    const btn = document.getElementById("btn-5050");
    btn.disabled = true;
    btn.innerHTML = `✂️ 50:50 Terpakai`;

    const currentQ = questions[currentIndex];
    const allBtns = document.querySelectorAll(".wg-opt-card");
    let hiddenCount = 0;

    allBtns.forEach((b, idx) => {
        if (idx !== currentQ.answer && hiddenCount < 2) {
            b.classList.add("faded");
            hiddenCount++;
        }
    });
}

function gunakan2xPoin() {
    if (used2x) return;
    used2x = true;
    doubleActive = true;
    const btn = document.getElementById("btn-2x");
    btn.disabled = true;
    btn.innerHTML = `🚀 2x Poin Aktif!`;
    document.getElementById("multiplier-badge").textContent = "🚀 2x POIN AKTIF";
}

document.getElementById("btn-next-question").addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    playScreen.classList.add("hidden");
    hentikanBacksound();
    resultScreen.classList.remove("hidden");

    const userName = localStorage.getItem("fisiq_user") || "Siswa SMA";
    const userKelas = localStorage.getItem("fisiq_kelas") || "XI-Mipa1";
    const nilaiAkhir = Math.round((correctAnswers / questions.length) * 100);
    localStorage.setItem("fisiq_last_grade", nilaiAkhir);

    let kategori = "Perlu Bimbingan";
    if (nilaiAkhir >= 86) kategori = "Sangat Baik";
    else if (nilaiAkhir >= 76) kategori = "Baik";
    else if (nilaiAkhir >= 66) kategori = "Cukup";

    const daftarNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const waktuSelesai = new Date().toLocaleString("id-ID", {
        day: "2-digit", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });

    daftarNilai.unshift({
        nama: userName,
        kelas: userKelas,
        jenis: `Quiz Pertemuan ${pertemuanAktif}`,
        benar: `${correctAnswers}/${questions.length}`,
        nilai: nilaiAkhir,
        poin: score,
        predikat: kategori,
        waktu: waktuSelesai,
        detailJawaban: riwayatJawabanQuiz
    });
    localStorage.setItem("fisiq_rekap_nilai", JSON.stringify(daftarNilai));

    document.getElementById("rubric-badge").textContent = `🏆 PREDIKAT: ${kategori.toUpperCase()} (${correctAnswers}/${questions.length} BENAR)`;
    document.getElementById("result-greeting").textContent = `Hasil Quiz Pertemuan ${pertemuanAktif} • ${userName} (${userKelas})`;
    document.getElementById("acc-percent-text").textContent = `${nilaiAkhir}%`;
    document.getElementById("acc-bar-fill").style.width = `${nilaiAkhir}%`;
    document.getElementById("final-grade").textContent = `${nilaiAkhir}`;
    document.getElementById("final-score").textContent = score;
    document.getElementById("final-streak").textContent = `${bestStreak}🔥`;

    const rekapQuiz = daftarNilai
        .filter(item => item.jenis === `Quiz Pertemuan ${pertemuanAktif}`)
        .slice(0, 5)
        .map(item => ({
            name: `${item.nama} (${item.kelas || "XI-Mipa1"}) • Nilai ${item.nilai}`,
            pts: Number(item.poin) || item.nilai * 15,
            isMe: item.nama === userName
        }));

    if (rekapQuiz.length < 3) {
        rekapQuiz.push({ name: "Nadia Putri (XI-Mipa1) • Nilai 90", pts: 1540, isMe: false });
        rekapQuiz.push({ name: "Rafi Pratama (XI-Mipa2) • Nilai 80", pts: 1320, isMe: false });
    }

    rekapQuiz.sort((a, b) => b.pts - a.pts);

    const lbList = document.getElementById("leaderboard-list");
    lbList.innerHTML = rekapQuiz.map((p, i) => `
        <div class="lb-row ${p.isMe ? "me" : ""}">
            <span>#${i + 1} ${p.name}</span>
            <span>${p.pts} Poin</span>
        </div>
    `).join("");
}

function kembaliKeBeranda() {
    hentikanBacksound();
    window.location.href = "beranda.html";
}

const urlParamsQuiz = new URLSearchParams(window.location.search);
const pQuiz = Number(urlParamsQuiz.get("pertemuan")) || 1;
pilihPertemuanQuiz(pQuiz);