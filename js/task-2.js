// массив обїектів з посиланнями на фото для галереї
const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  }
];

// пошук необхідних елементів у DOM-дереві
const listGallery = document.querySelector(".gallery");

// генерація потрібної розмітки майбутньої галереї та вставка у DOM-дерево
const markup = images.map(img =>`<li class="list-item">
                              <img 
                                src="${img.url}"
                                alt="${img.alt}"
                                style="width:360px; height:300px; object-fit:cover;"
                                /></li>`).join("");
listGallery.insertAdjacentHTML("beforeend", markup)

// стилізація розмітки галереї через JS
listGallery.style.listStyle="none";
listGallery.style.display = "flex";
listGallery.style.flexWrap = "wrap";
listGallery.style.backgroundColor = "white";
listGallery.style.rowGap = "48px";
listGallery.style.columnGap = "24px";
listGallery.style.maxWidth = "1440px";
listGallery.style.marginLeft = "auto";
listGallery.style.marginRight = "auto";
listGallery.style.padding = "100px 156px";