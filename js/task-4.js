// пошук елемента форми у DOM-дереві
const formEl = document.querySelector(".login-form");

// слухач події сабміт на формі
formEl.addEventListener("submit", checkSubmit);

// функція обробник події сабміт
function checkSubmit(event) {
    event.preventDefault();
   const {
    elements: { email, password }
    } = event.currentTarget; 
    if (email.value.trim() === "" || password.value.trim() === "") {
    return alert("Please fill in all the fields!");
    }
    const result = {
        [email.name] : email.value.trim(),
        [password.name] : password.value.trim(),
    };
    console.log(result);
    event.currentTarget.reset();
};
