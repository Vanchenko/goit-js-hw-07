// пошук необхідних елементів у DOM-дереві
const listCategories = document.querySelector('#categories');
const listItem=document.querySelectorAll(".item");

console.log("Number of categories: ",listCategories.children.length)
// перебір псевдомасива вкладених елементів та вивід результатів
listItem.forEach( elem => {
    console.log("Category:",elem.firstElementChild.textContent)
    console.log("Elements:",elem.lastElementChild.children.length)
})