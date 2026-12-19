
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
