// 1. قاعدة بياناتك المحلية (البيانات المخصصة)
const localPlayerDB = {
    messi: {
        name: "Lionel Messi",
        photo: "messi photo.AVIF",
        goals: "850+",
        assists: "350+",
        clubs: ["Barcelona", "PSG", "Inter Miami"],
        honours: ["World Cup 2022", "8x Ballon d'Or", "4x UCL"]
    },
    ronaldo: {
        name: "Cristiano Ronaldo",
        photo: "ronaldo euro.jpeg",
        goals: "930+",
        assists: "270+",
        clubs: ["Man Utd", "Real Madrid", "Juventus", "Al Nassr"],
        honours: ["5x UCL", "Euro 2016", "5x Ballon d'Or"]
    }
};

// 2. دالة البحث الرئيسية
async function searchPlayer() {
    const query = document.getElementById("playerSearch").value.trim();
    const lowerQuery = query.toLowerCase();
    const resultDiv = document.getElementById("player-result");
    const spinner = document.getElementById("loading-spinner");

    if (!query) return;

    // تصفية النتائج القديمة وإظهار التحميل
    resultDiv.innerHTML = "";
    spinner.style.display = "block";

    // أولاً: التحقق محلياً
    if (localPlayerDB[lowerQuery]) {
        setTimeout(() => { // تأخير بصري بسيط لمحاكاة البحث
            spinner.style.display = "none";
            renderPlayerCard(localPlayerDB[lowerQuery]);
        }, 600);
        return;
    }

    // ثانياً: البحث عالمياً عبر API
    try {
        const response = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${query}`);
        const data = await response.json();

        spinner.style.display = "none";

        if (data.player && data.player.length > 0) {
            const p = data.player[0];
            const apiData = {
                name: p.strPlayer,
                photo: p.strThumb || "https://via.placeholder.com/600x800?text=No+Photo+Available",
                goals: p.strNumber || "N/A",
                assists: p.strPosition || "Professional",
                clubs: [p.strTeam, p.strNationality],
                honours: [p.strHeight || "---", p.strWeight || "---", "Global Scouted Data"]
            };
            renderPlayerCard(apiData);
        } else {
            resultDiv.innerHTML = `<p style="text-align:center; padding:50px; color:#555; font-size:1.2rem;">Player not found in local or global scouts.</p>`;
        }
    } catch (error) {
        spinner.style.display = "none";
        resultDiv.innerHTML = `<p style="text-align:center; padding:50px; color:#e94560;">Scouting network error. Please check connection.</p>`;
    }
}

// 3. دالة بناء الكارت
function renderPlayerCard(p) {
    const resultDiv = document.getElementById("player-result");
    resultDiv.innerHTML = `
        <div class="player-row">
            <div class="player-img-container">
                <img src="${p.photo}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/600x800?text=Image+Not+Found'">
            </div>
            <div class="player-info">
                <p style="color:#e94560; letter-spacing:3px; font-weight:700; font-size:0.8rem;">VERIFIED ANALYTICS</p>
                <h2>${p.name}</h2>
                
                <div class="stats-grid">
                    <div class="stat-item"><b>${p.goals}</b><span>Goals / No.</span></div>
                    <div class="stat-item"><b>${p.assists}</b><span>Position</span></div>
                </div>

                <div class="career-info">
                    <p><strong>TEAMS / NAT:</strong> ${p.clubs.join(" • ")}</p>
                    <p><strong>ATTRIBUTES:</strong> ${p.honours.join(" • ")}</p>
                </div>
            </div>
        </div>
    `;
    // تمرير الشاشة للنتيجة
    setTimeout(() => {
        window.scrollTo({ top: resultDiv.offsetTop - 50, behavior: 'smooth' });
    }, 100);
}

// 4. تفعيل زر Enter للبحث
document.getElementById("playerSearch").addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchPlayer();
});