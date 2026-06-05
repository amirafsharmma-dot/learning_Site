const closeBtn = document.getElementById("closeBtn");
const openBtn = document.getElementById("openBtn");
const drawer = document.getElementById("drawer");

//__________________________________________

const drop = document.getElementById("NavTxt");
const navdrop = document.getElementById("navtxtjs");

const drop2 = document.getElementById("NavTxt2");
const navdrop2 = document.getElementById("navtxtjs2");

//__________________________________________

closeBtn.addEventListener("click", () => {
  drawer.classList.toggle("toggleNav");
  document.body.style.overflow = "scroll";
});

openBtn.addEventListener("click", () => {
  drawer.classList.toggle("toggleNav");
  document.body.style.overflow = "scroll";
});

//__________________________________________

drop.addEventListener("click", () => {
  navdrop.classList.toggle("hidden");
});

drop2.addEventListener("click", () => {
  navdrop2.classList.toggle("hidden2");
});

// const productImage = document.querySelectorAll(".product-image");
// const productBox = document.querySelectorAll(".card--box");

// window.addEventListener("scroll", () => {
//   const boxPosition = productBox.getBoundingClientRect().top;
//   const windowHeight = window.innerHeight;

//   if (boxPosition < windowHeight && boxPosition > 0) {
//     productImage.classList.add("visible");
//   }
// });

const heroImage = document.querySelector(".hero-img");
const herotext = document.querySelector(".hero--text");

window.addEventListener("load", () => {
  heroImage.classList.add("visible");
  herotext.classList.add("visible");
});

document.querySelectorAll(".card--box").forEach((box) => {
  const img = box.querySelector(".product-image");

  window.addEventListener("scroll", () => {
    const boxTop = box.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (boxTop < windowHeight && boxTop > 0) {
      img.classList.add("visible");
    }
  });
});
