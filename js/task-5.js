// функція випадковий генератор кольору
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// пошук необхідних елементів у DOM-дереві
const buttonEl = document.querySelector(".change-color");
const spanEl = document.querySelector(".color");
const bodyEl = document.querySelector("body");

// функція обробник події click
const changeColor = () => {
  const color = getRandomHexColor();
  spanEl.textContent = color;
  bodyEl.style.backgroundColor = color;
};

// слухач події click на кнопці
buttonEl.addEventListener("click", changeColor);