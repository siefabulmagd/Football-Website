// ================= Countdown Logic =================
const countdownDate = new Date("June 20, 2026 21:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    let diff = countdownDate - now;
    if (diff < 0) diff = 0;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    if(document.getElementById("days")){
        document.getElementById("days").textContent = String(days).padStart(2, '0');
        document.getElementById("hours").textContent = String(hours).padStart(2, '0');
        document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
        document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
    }
}, 1000);

// ================= Navigation Logic =================
function goToMatch(matchId) {
    window.location.href = "match/match_sabagh.html?id=" + matchId;
}

function goToLeague(leagueId) {
    window.location.href = "Leagues.html?id=" + leagueId;
}

document.addEventListener("DOMContentLoaded", () => {
    // ربط مباريات
    document.getElementById("Liverpool_City")?.addEventListener("click", () => goToMatch('liv_mc'));
    document.getElementById("Barcelona_Madrid")?.addEventListener("click", () => goToMatch('bar_rma'));
        document.getElementById("Ahly_Zamalek")?.addEventListener("click", () => goToMatch('ahly_zamalek'));
    document.getElementById("Hilal_Ittihad")?.addEventListener("click", () => goToMatch('hilal_ittihad'));
    
});


