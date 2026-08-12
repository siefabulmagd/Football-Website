// قاعدة البيانات بصيغة JSON
const newsDatabase = [
    {
        id: 1,
        category: "match",
        headline: "Liverpool strikes back",
        content: "Liverpool has scored 3 goals yesterday in an amazing match!",
        imageURL: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
        extra: { team1: "Liverpool", team2: "Man City", score1: 3, score2: 2 }
    },
    {
    id: 2,
    category: "news",
    headline: "Egypt qualify for the Round of 16 at AFCON",
    content: "Egypt have secured qualification to the Round of 16 of the Africa Cup of Nations after a strong performance in the group stage.",
    imageURL: "https://www.cafonline.com/media/qp0nncde/b25lzmn1941.jpg?width=1320"
},
    {
    id: 3,
    category: "stadium",
    headline: "Lusail Stadium: An Iconic World Cup Venue",
    content: "Lusail Stadium is one of the most iconic stadiums in the world. Located in Qatar, it hosted the 2022 FIFA World Cup final and has a seating capacity of over 88,000 spectators, making it the largest stadium in the tournament.",
    imageURL: "https://visitqatar.com/adobe/dynamicmedia/deliver/dm-aid--d4d51bf2-62fa-4c38-b801-f8025a1d43c4/lusail-stadium-81.jpg?quality=75&preferwebp=true"
}

];

const newsboard = document.getElementById("newsboard");
// دالة لعرض الأخبار
function displayNews(items) {
    newsboard.innerHTML = "";
    if (items.length === 0) {
        newsboard.innerHTML = '<div class="no-news">No news found in this category.</div>';
        return;
    }
    items.forEach(news => {
        const item = document.createElement("div");
        item.className = "news-item";
        let extraHtml = "";
        if (news.category === "match" && news.extra) {
            extraHtml = `<div class="match-scoreboard">${news.extra.team1} ${news.extra.score1} : ${news.extra.score2} ${news.extra.team2}</div>`;
        }
        item.innerHTML = `
            <img src="${news.imageURL}" alt="${news.headline}">
            <div class="news-content">
                <span class="news-category category-${news.category}">${news.category}</span>
                <div class="news-caption">
                    <strong>${news.headline}</strong>
                    <p>${news.content}</p>
                </div>
                ${extraHtml}
            </div>
        `;
        newsboard.appendChild(item);
    });
}

// دالة التصفية (Filtering)
function filterNews(category, btn) {
    // تحديث شكل الأزرار النشطة
    document.querySelectorAll("#newsbar button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // تحديث العنوان الرئيسي
    const titles = { 
        all: "Trending News", 
        match: "Match Results", 
        player: "Player News", 
        team: "Team Updates" 
    };
    document.getElementById("title-for-newsbar").innerText = titles[category] || "News";

    // عملية الفلترة
    const filtered = category === "all" ? newsDatabase : newsDatabase.filter(n => n.category === category);
    displayNews(filtered);
}

// تحميل الأخبار بالكامل عند فتح الصفحة لأول مرة
window.onload = () => displayNews(newsDatabase);