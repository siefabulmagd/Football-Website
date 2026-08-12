// قاعدة بيانات الأندية
const allClubsData = {
    "real_madrid": {
        name: "Real Madrid CF",
        league: "La Liga",
        stadium: "Santiago Bernabéu",
        founded: 1902,
        description: "Real Madrid is a professional football club based in Madrid, Spain. Known as 'Los Blancos', they have won a record 15 UEFA Champions League titles and are recognized as the FIFA Club of the 20th Century."
    },
    "barcelona": {
        name: "FC Barcelona",
        league: "La Liga",
        stadium: "Spotify Camp Nou",
        founded: 1899,
        description: "FC Barcelona, often referred to as Barça, is a world-renowned club from Catalonia, Spain. The club is famous for its 'More than a club' philosophy and its legendary youth academy, La Masia."
    },
    "liverpool": {
        name: "Liverpool FC",
        league: "Premier League",
        stadium: "Anfield",
        founded: 1892,
        description: "Liverpool Football Club is one of England's most successful teams, with numerous league titles and 6 European Cups. Their anthem 'You'll Never Walk Alone' is famous worldwide."
    },
    "man_city": {
        name: "Manchester City FC",
        league: "Premier League",
        stadium: "Etihad Stadium",
        founded: 1880,
        description: "Manchester City, known as 'The Cityzens', has become a dominant force in modern football, winning multiple Premier League titles and their first Champions League in 2023 under Pep Guardiola."
    },
    "al_ahly": {
    name: "Al Ahly SC",
    league: "Egyptian Premier League",
    stadium: "Cairo International Stadium",
    founded: 1907,
    description: "Al Ahly Sporting Club is Egypt's most successful football club and one of the most decorated clubs in Africa. Known as 'The Red Devils', they have a rich history of domestic and continental success."
},
"zamalek": {
    name: "Zamalek SC",
    league: "Egyptian Premier League",
    stadium: "Cairo International Stadium",
    founded: 1911,
    description: "Zamalek Sporting Club, based in Cairo, is one of Egypt's top football teams. Known as 'The White Knights', they have a fierce rivalry with Al Ahly and a strong record in both domestic and African competitions."
},
"al_hilal": {
    name: "Al Hilal SFC",
    league: "Saudi Pro League",
    stadium: "King Fahd International Stadium",
    founded: 1957,
    description: "Al Hilal Saudi Football Club is one of the most successful clubs in Asia, based in Riyadh, Saudi Arabia. Known as 'The Blue Waves', they have won numerous league titles and multiple AFC Champions League trophies."
},
"al_ittihad": {
    name: "Al Ittihad Club",
    league: "Saudi Pro League",
    stadium: "King Abdullah Sports City",
    founded: 1927,
    description: "Al Ittihad Club, based in Jeddah, is one of Saudi Arabia's oldest and most successful football clubs. Nicknamed 'The Tigers', they have a proud history of domestic league and continental achievements."
}

};

function displayClubDetails() {
    // الحصول على الـ ID من الرابط
    const params = new URLSearchParams(window.location.search);
    const clubId = params.get('id') || "real_madrid"; // الافتراضي ريال مدريد لو مفيش ID
    
    const club = allClubsData[clubId];

    if (club) {
        document.getElementById('club-name').textContent = club.name;
        document.getElementById('league').textContent = club.league;
        document.getElementById('league-badge').textContent = club.league;
        document.getElementById('stadium').textContent = club.stadium;
        document.getElementById('founded').textContent = club.founded;
        document.getElementById('description').textContent = club.description;
        document.getElementById('browser-title').innerText = club.name + " - Club Details";
    }
}

document.addEventListener('DOMContentLoaded', displayClubDetails);