// пошук необхідних елементів у DOM-дереві
const inpEl = document.querySelector("#name-input");
const spanEl = document.querySelector("#name-output");
// функція-обробник події "input"
const  inputClick = () => {
    if (inpEl.value === '') {
        spanEl.textContent = 'Anonymous';
    }
    else {
        spanEl.textContent = inpEl.value.trim();
    };
};
// Додавання слухача події до обраного елемента
inpEl.addEventListener('input', inputClick);