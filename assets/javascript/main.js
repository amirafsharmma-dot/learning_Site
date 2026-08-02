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
  if (window.innerWidth <= 500) {
    navdrop.classList.toggle("hidden");
  }
});

drop2.addEventListener("click", () => {
  if (window.innerWidth <= 500) {
    navdrop2.classList.toggle("hidden2");
  }
});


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


////////////////////////////////////

const counters = document.querySelectorAll(".counter");
const targets = [150, 1240, 80, 120];

function update(counter, target) {
  let current = 0;
  const timer = setInterval(() => {
    current++;
    counter.innerHTML = `${current}<sup>+</sup>`;
    if (current >= target) {
      clearInterval(timer);
    }
  }, 0);
  
}

window.addEventListener("scroll", () => {
  counters.forEach((counter, index) => {
    const top = counter.getBoundingClientRect().top;
    if (top < window.innerHeight && !counter.dataset.started) {
      counter.dataset.started = "true";
      update(counter, targets[index]);
    }
  });
});


const links = document.querySelectorAll(".nav--mobile a")


  links.forEach((link) => {
    link.addEventListener("click", () => {
      links.forEach((el) => {
        el.classList.remove("active")
      })
      link.classList.add("active")

    })
  })
