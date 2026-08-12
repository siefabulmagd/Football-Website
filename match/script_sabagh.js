const matchesData = {
    "bar_rma": {
        title: "Real Madrid vs Barcelona",
        homeId: "real_madrid", awayId: "barcelona", // أضفت معرفات الأندية
        homeName: "Real Madrid", awayName: "Barcelona",
        homeLogo: "logo1.png", awayLogo: "logo.png",
        score: "0 - 2", status: "Full Time",
        video: "https://www.youtube.com/embed/g3pTnK6jRfo",
        homeScorers: ["Rüdiger <span class='card red'></span>"],
        awayScorers: ["Raphinha 12' (Pen)", "Lamine Yamal 63'"],
        homeLineup: ["1 Courtois (GK)", "17 Asencio", "22 Rüdiger", "5 Bellingham", "7 Vinícius"],
        awayLineup: ["13 Garcia (GK)", "23 Koundé", "5 Cubarsí", "11 Raphinha", "10 Lamine Yamal"]
    },
    "liv_mc": {
        title: "Liverpool vs Man City",
        homeId: "liverpool", awayId: "man_city", 
        homeName: "Liverpool", awayName: "Man City",
        homeLogo: "lever.png", awayLogo: "man_city.png",
        score: "1 - 1", status: "Full Time",
        video: "https://www.youtube.com/embed/some_video_id",
        homeScorers: ["Mohamed Salah 45'"],
        awayScorers: ["Omar Marmoush 72'"],
        homeLineup: ["1 Alisson (GK)", "4 Van Dijk", "11 Mo Salah", "10 Mac Allister"],
        awayLineup: ["31 Ederson (GK)", "17 De Bruyne", "9 Haaland", "47 Foden"]
    },
        "ahly_zamalek": {
    title: "Al Ahly vs Zamalek",
    homeId: "al_ahly", awayId: "zamalek",
    homeName: "Al Ahly", awayName: "Zamalek",
    homeLogo: "ahly.png", awayLogo: "zamalekk.png",

    score: "- -", 
    status: "Not Started",

    video: "",

    homeScorers: [],
    awayScorers: [],

    homeLineup: [],
    awayLineup: []
},


    // ====== 4 الهلال × الاتحاد ======
    "hilal_ittihad": {
        title: "Al Hilal vs Al Ittihad",
        homeId: "al_hilal", awayId: "al_ittihad",
        homeName: "Al Hilal", awayName: "Al Ittihad",
        homeLogo: "hilal.png", awayLogo: "etihad.png",
        score: "3 - 2", status: "Full Time",
        video: "https://www.youtube.com/embed/some_video_id",
        homeScorers: ["Mitrović 18'", "Salem Al-Dawsari 61'", "Malcom 84'"],
        awayScorers: ["Benzema 40'", "Romarinho 70'"],
        homeLineup: ["37 Bono (GK)", "5 Koulibaly", "9 Mitrović"],
        awayLineup: ["1 Marcelo Grohe (GK)", "9 Benzema", "11 Romarinho"]
    }
};

function loadMatchDetails() {
    const params = new URLSearchParams(window.location.search);
    const matchId = params.get('id') || "bar_rma";
    const data = matchesData[matchId];

    if (data) {
        document.getElementById("page-title").innerText = data.title;
        document.getElementById("home-name").innerText = data.homeName;
        document.getElementById("away-name").innerText = data.awayName;
        
        const homeLogoImg = document.getElementById("home-logo");
        const awayLogoImg = document.getElementById("away-logo");
        
        homeLogoImg.src = data.homeLogo;
        awayLogoImg.src = data.awayLogo;

        // وظائف النقر للذهاب لصفحة النادي
// نخرج من مجلد match ثم ندخل مجلد team لفتح صفحة club.html
homeLogoImg.onclick = () => window.location.href = `../team/club.html?id=${data.homeId}`;
awayLogoImg.onclick = () => window.location.href = `../team/club.html?id=${data.awayId}`;

        document.getElementById("match-score").innerText = data.score;
        document.getElementById("match-status").innerText = data.status;
        document.getElementById("match-video").src = data.video;
        document.getElementById("home-scorers").innerHTML = data.homeScorers.map(s => `<p>${s}</p>`).join('');
        document.getElementById("away-scorers").innerHTML = data.awayScorers.map(s => `<p>${s}</p>`).join('');
        document.getElementById("lineup-home-title").innerText = data.homeName;
        document.getElementById("lineup-away-title").innerText = data.awayName;
        document.getElementById("home-lineup-list").innerHTML = data.homeLineup.map(p => `<li>${p}</li>`).join('');
        document.getElementById("away-lineup-list").innerHTML = data.awayLineup.map(p => `<li>${p}</li>`).join('');
    }
}

function toggleSection(section) {
    document.querySelectorAll(".display-section").forEach(sec => sec.style.display = "none");
    document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));
    document.getElementById("section-" + section).style.display = "block";
    document.getElementById("tab-" + section).classList.add("active");
}

document.addEventListener("DOMContentLoaded", loadMatchDetails);