const pages = document.querySelectorAll(".page");
let current = 0;

document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", () => {
    pages[current].classList.remove("active");
    current++;
    if (pages[current]) pages[current].classList.add("active");
  });
});

// PÉTALOS Y CORAZONES
const container = document.querySelector(".falling-elements");
const symbols = ["🌸", "🍃", "❤️"];

setInterval(() => {
  const span = document.createElement("span");
  span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = 5 + Math.random() * 5 + "s";
  container.appendChild(span);

  setTimeout(() => span.remove(), 10000);
}, 400);