
const buttons = document.querySelectorAll(".sports button");
const title = document.querySelector("main h2");

const sportsNames = [
  "مباريات كرة القدم",
  "مباريات كرة السلة",
  "مباريات التنس",
  "مباريات الكرة الطائرة",
  "مباريات كرة اليد"
];

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    title.textContent = sportsNames[index];

    const notice = document.querySelector(".notice");
    notice.textContent = "البيانات المعروضة تجريبية وليست نتائج مباشرة.";

    const matches = document.querySelectorAll(".match");
    matches.forEach(match => {
      match.style.display = index === 0 ? "flex" : "none";
    });

    if (index !== 0) {
      notice.textContent = "قريباً: مباريات هذه الرياضة.";
    }
  });
});

console.log("JODSCORE is ready!");

const navItems = document.querySelectorAll(".nav-item");
const mainTitle = document.querySelector("main h2");
const notice = document.querySelector(".notice");
const matchCards = document.querySelectorAll(".match");

const pages = {
  home: "مباريات اليوم",
  matches: "جميع المباريات",
  leagues: "البطولات",
  news: "الأخبار الرياضية",
  favorites: "المباريات المفضلة"
};

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(button =>
      button.classList.remove("active")
    );

    item.classList.add("active");

    const page = item.dataset.page;
    mainTitle.textContent = pages[page];

    const showMatches = page === "home" || page === "matches";

    matchCards.forEach(match => {
      match.style.display = showMatches ? "flex" : "none";
    });

    if (showMatches) {
      notice.textContent = "النتائج الحالية تجريبية وليست مباشرة.";
    } else {
      notice.textContent = "هذا القسم قيد التطوير، سنضيف محتواه قريباً.";
    }
  });
});
