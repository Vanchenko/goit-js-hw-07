// функція випадковий генератор кольору
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
// пошук необхідних елементів у DOM-дереві
const inputEl = document.querySelector('input');
const createBtnEl = document.querySelector('button[data-create]');
const destroyBtnEl = document.querySelector('button[data-destroy]');

// функція створення елементів
function createBoxes(amount) {
  const newStructEl = [];
  let size = 30;
  const divEl = document.querySelector("#boxes");
  for (let i = 0; i < amount; i += 1) {
    const elem = document.createElement("div");
    elem.style.width = `${size}px`;
    elem.style.height = `${size}px`;
    elem.style.backgroundColor = getRandomHexColor();
    // elem.style.marginTop = "10px";
    newStructEl.push(elem);
    size = size + 10;
  }
  const markup = newStructEl.map(elem => {return elem.outerHTML}).join("");
  divEl.innerHTML=markup;
  inputEl.value = '';
  boxes.style.width = `488px`;
  if (size>422) { boxes.style.width = `${size + 64}px`}
}
// функція очищення колекції елементів
function destroyClick() {
  const divDestrEl = document.querySelector("#boxes");
  divDestrEl.innerHTML = '';
  boxes.style.width = `488px`
}

// слухачі подій створення та очищення елементів
createBtnEl.addEventListener("click", () => {
    const amount = Number(inputEl.value.trim());
  if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
    alert('Введи число від 1 до 100');
    return;
  }
    createBoxes(Number(amount))});
destroyBtnEl.addEventListener("click", destroyClick);