
const buttons = document.querySelectorAll(".sports button");
const navItems = document.querySelectorAll(".nav-item");

const title = document.querySelector("main h2");
const notice = document.querySelector(".notice");
const matches = document.querySelectorAll(".match");

const sportsNames = [
  "مباريات كرة القدم",
  "مباريات كرة السلة",
  "مباريات التنس",
  "مباريات الكرة الطائرة",
  "مباريات كرة اليد"
];

const pages = {
  home: "مباريات اليوم",
  matches: "جميع المباريات",
  leagues: "البطولات",
  news: "الأخبار الرياضية",
  favorites: "المباريات المفضلة"
};

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    title.textContent = sportsNames[index];
    notice.textContent = "النتائج المعروضة تجريبية وليست مباشرة.";

    matches.forEach(match => {
      match.style.display = index === 0 ? "flex" : "none";
    });

    if (index !== 0) {
      notice.textContent = "قريباً: مباريات هذه الرياضة.";
    }
  });
});

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(b => b.classList.remove("active"));
    item.classList.add("active");

    const page = item.dataset.page;
    title.textContent = pages[page] || "JODSCORE";

    const showMatches = page === "home" || page === "matches";

    matches.forEach(match => {
      match.style.display = showMatches ? "flex" : "none";
    });

    notice.textContent = showMatches
      ? "النتائج الحالية تجريبية وليست مباشرة."
      : "هذا القسم قيد التطوير، سنضيف محتواه قريباً.";
  });
});

console.log("JODSCORE is ready!");
