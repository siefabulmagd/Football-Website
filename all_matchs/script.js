// قاعدة بيانات البطولات بصيغة JSON
const tournamentsDatabase = [
    {
        id: 1,
        category: "champions",
        title: "UEFA Champions League 2025",
        status: "live",
        date: "2025-12-31",
        team1: "Real Madrid",
        team2: "Manchester City",
        score1: 2,
        score2: 1,
        location: "Santiago Bernabéu Stadium",
        description: "The most prestigious club tournament in European football",
        imageURL: "https://img.uefa.com/imgml/uefacom/ucl/social/og-matches.jpg"
    },
    {
    id: 2,
    category: "international",
    title: "Egypt vs BEN Friendly Match 2025",
    status: "upcoming",
    date: "2026-01-05",
    team1: "Egypt",
    team2: "BEN",
    score1: null,
    score2: null,
    location: "Cairo International Stadium",
    description: "An exciting international friendly match between Egypt and BEN",
    imageURL: "https://www.moroccoworldnews.com/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-29-at-10.07.50.jpeg"
},
{
    id: 3,
    category: "league",
    title: "Manchester City vs Arsenal",
    status: "live",
    date: "2026-01-10",
    team1: "Manchester City",
    team2: "Arsenal",
    score1: 2,
    score2: 1,
    location: "Etihad Stadium",
    description: "Top clash in the English Premier League",
    imageURL: "https://cdn.prod.website-files.com/6283f8ab1f48390b39a30c77/652593a652f7acbb9208f4b9_Arsenal-vs-Man-City.jpg.webp"
},
{
    id: 4,
    category: "international",
    title: "Spain vs Portugal",
    status: "upcoming",
    date: "2026-01-15",
    team1: "Spain",
    team2: "Portugal",
    score1: null,
    score2: null,
    location: "Santiago Bernabéu",
    description: "International friendly clash between Spain and Portugal",
    imageURL: "https://static01.nyt.com/athletic/uploads/wp/2025/06/08164038/GettyImages-2219201250-scaled.jpg"
},
{
    id: 5,
    category: "international",
    title: "Brazil vs Argentina",
    status: "upcoming",
    date: "2026-01-20",
    team1: "Brazil",
    team2: "Argentina",
    score1: null,
    score2: null,
    location: "Maracanã Stadium",
    description: "South American international friendly",
    imageURL: "https://tmssl.akamaized.net//images/foto/galerie/arg-bra-spotlight-1742807654-164151.png"
},
{
    id: 6,
    category: "cup",
    title: "Liverpool vs Chelsea - FA Cup Final",
    status: "finished",
    date: "2026-01-02",
    team1: "Liverpool",
    team2: "Chelsea",
    score1: 3,
    score2: 2,
    location: "Wembley Stadium",
    description: "Thrilling FA Cup final match",
    imageURL: "https://img.chelseafc.com/image/upload/f_auto,c_fill,ar_16:9,q_90/video/2024/02/25/FULL_Chelsea_vs_Liverpool_Carabao_Cup_Final_2023-24_v2.jpg"
},
{
    id: 7,
    category: "league",
    title: "Atletico Madrid vs Sevilla",
    status: "live",
    date: "2026-01-08",
    team1: "Atletico Madrid",
    team2: "Sevilla",
    score1: 1,
    score2: 1,
    location: "Cívitas Metropolitano",
    description: "La Liga competitive encounter",
    imageURL: "https://fancode.com/skillup-uploads/prod-images/2024/01/WhatsApp-Image-2024-01-24-at-19.10.30.jpeg"
},
{
    id: 8,
    category: "international",
    title: "France vs Germany",
    status: "upcoming",
    date: "2026-01-18",
    team1: "France",
    team2: "Germany",
    score1: null,
    score2: null,
    location: "Stade de France",
    description: "European giants face off in a friendly",
    imageURL: "https://c8.alamy.com/comp/PJEYMC/munich-deutschland-06th-sep-2018-antoine-griezmann-l-france-versus-timo-werner-r-germany-gesfootballuefa-nations-league-201819-1-matchday-germany-france-06092018-footballnations-league-germany-vs-france-munich-september-6-2018-usage-worldwide-credit-dpaalamy-live-news-PJEYMC.jpg"
},
{
    id: 9,
    category: "cup",
    title: "Al Ahly vs Zamalek - Egypt Cup",
    status: "upcoming",
    date: "2026-01-25",
    team1: "Al Ahly",
    team2: "Zamalek",
    score1: null,
    score2: null,
    location: "Cairo Stadium",
    description: "Classic Egyptian derby in the Egypt Cup",
    imageURL: "https://www.cafonline.com//media/rehhrpwc/supercup-tickets.jpg?width=1200"
}


];
//============================= JSON ========================
// Function
function renderTournaments(category = 'all') {
    const board = document.getElementById('tournamentBoard');
    board.innerHTML = '';

    const filtered = category === 'all' 
        ? tournamentsDatabase 
        : tournamentsDatabase.filter(t => t.category === category);

    if (filtered.length === 0) {
        board.innerHTML = '<div class="no-tournaments">No tournaments available in this category</div>';
        return;
    }

    filtered.forEach(tournament => {
        const card = document.createElement('div');
        card.classList.add('tournament-card');
        
        const statusClass = `status-${tournament.status}`;
        const statusText = tournament.status === 'live' ? 'LIVE NOW' : 
                         tournament.status === 'upcoming' ? 'UPCOMING' : 'FINISHED';

        card.innerHTML = `
            <img src="${tournament.imageURL}" alt="${tournament.title}" class="tournament-image">
            <div class="tournament-status ${statusClass}">${statusText}</div>
            <div class="tournament-content">
                <span class="tournament-category category-${tournament.category}">${tournament.category}</span>
                <h3 class="tournament-title">${tournament.title}</h3>
                <div class="tournament-info">${new Date(tournament.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                <div class="match-display">
                    <div class="teams-row">
                        <span class="team-name">${tournament.team1}</span>
                        <span class="match-score">${tournament.score1}</span>
                    </div>
                    <div class="match-vs">VS</div>
                    <div class="teams-row">
                        <span class="team-name">${tournament.team2}</span>
                        <span class="match-score">${tournament.score2}</span>
                    </div>
                    <div class="tournament-location">${tournament.location}</div>
                </div>
                <button class="btn-details" onclick="showTournamentDetails(${tournament.id})">View Details</button>
            </div>
        `;

        board.appendChild(card);
    });
}

// عرض التفاصيل
function showTournamentDetails(tournamentId) {
    const tournament = tournamentsDatabase.find(t => t.id === tournamentId);
    if (!tournament) return;

    const modal = document.getElementById('tournamentModal');
    const modalBody = document.getElementById('modalBody');

    const statusClass = `status-${tournament.status}`;
    const statusText = tournament.status === 'live' ? 'LIVE NOW' : 
                     tournament.status === 'upcoming' ? 'UPCOMING' : 'FINISHED';

    modalBody.innerHTML = `
        <h2 class="modal-title">${tournament.title}</h2>
        <div class="modal-info">
            <span class="tournament-category category-${tournament.category}">${tournament.category}</span>
            <span class="tournament-status ${statusClass}">${statusText}</span>
        </div>
        <div class="modal-date">
            <p><strong>Date:</strong> ${new Date(tournament.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p><strong>Status:</strong> ${tournament.status.toUpperCase()}</p>
            <p style="color: #888; margin-top: 1rem;">${tournament.description}</p>
        </div>
        <div class="modal-match-section">
            <h3>Match Details</h3>
            <div class="modal-match-display">
                <div class="modal-teams-row">
                    <div class="modal-team-info">
                        <span class="modal-team-name">${tournament.team1}</span>
                    </div>
                    <span class="modal-score">${tournament.score1}</span>
                </div>
                <div style="text-align: center; color: #888; font-weight: 600; margin: 1rem 0;">VS</div>
                <div class="modal-teams-row">
                    <div class="modal-team-info">
                        <span class="modal-team-name">${tournament.team2}</span>
                    </div>
                    <span class="modal-score">${tournament.score2}</span>
                </div>
                <div class="modal-match-location">
                    📍 ${tournament.location}
                </div>
            </div>
        </div>
        <button class="modal-close-btn" onclick="closeTournamentModal()">Close</button>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeTournamentModal() {
    const modal = document.getElementById('tournamentModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

document.querySelector('.close').addEventListener('click', closeTournamentModal);
window.addEventListener('click', (e) => { if (e.target === document.getElementById('tournamentModal')) closeTournamentModal(); });
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeTournamentModal(); });

function updateActiveButton(buttonId) {
    document.querySelectorAll('#tournamentbar button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(buttonId).classList.add('active');
}

// أزرار الفلترة
document.getElementById('all-button').addEventListener('click', () => { renderTournaments('all'); document.getElementById('title-for-tournamentbar').textContent = 'All Tournaments'; updateActiveButton('all-button'); });
document.getElementById('champions-button').addEventListener('click', () => { renderTournaments('champions'); document.getElementById('title-for-tournamentbar').textContent = 'Champions League'; updateActiveButton('champions-button'); });
document.getElementById('league-button').addEventListener('click', () => { renderTournaments('league'); document.getElementById('title-for-tournamentbar').textContent = 'National Leagues'; updateActiveButton('league-button'); });
document.getElementById('cup-button').addEventListener('click', () => { renderTournaments('cup'); document.getElementById('title-for-tournamentbar').textContent = 'Cup Competitions'; updateActiveButton('cup-button'); });
document.getElementById('international-button').addEventListener('click', () => { renderTournaments('international'); document.getElementById('title-for-tournamentbar').textContent = 'International Tournaments'; updateActiveButton('international-button'); });

// تحميل أولي
renderTournaments('all');
