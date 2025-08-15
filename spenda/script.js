// Toggle mobile menu
const menu = document.querySelector(".menu");
const mobileNav = document.querySelector(".mobile-nav");

const mobileNavLinks = document.querySelectorAll("li");

menu.addEventListener("click", function () {
  mobileNav.classList.toggle("active");
  if (mobileNav.classList.contains("active")) {
    this.innerHTML = `
      <img src="./assets/x.svg" alt="">
      `;
  } else {
    this.innerHTML = `
      <img src="./assets/menu.svg" alt="">
      `;
  }
  this.classList.toggle("active");
});

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
    menu.innerHTML = `
      <img src="./assets/menu.svg" alt="">
      `;
  });
});

// REVIEWS
const reviews = [
  {
    id: 1,
    name: "Kolawale Adewale",
    job: "Software developer",
    img: "./images/customer-1.png",
    text: "“I used to spend a lot on gas, but with Spenda, I realised my fuel costs. Now, by walking more, I've cut my gas expenses by 20%”",
  },
  {
    id: 2,
    name: "Annabel Anthony",
    job: "UI/UX Designer",
    img: "./images/customer-2.png",
    text: "“Since I began using the Spenda expense tracker,  I've become more mindful of overspending and have shifted my focus to prioritizing needs over wants.”",
  },
  {
    id: 3,
    name: "Stanley Johnson",
    job: "Engineer",
    img: "./images/customer-3.png",
    text: "“Lorem ipsummmmmmmmmmmmmmm i lorem ipsum lorem ipsummmmmmmmmm loewwmmmm ipsumm lorem oposn ipusm lore ipssummmmmmmmmmm",
  },
];

const img = document.querySelector(".customer-image");
const author = document.querySelector(".author");
const job = document.querySelector(".job");
const review = document.querySelector(".review");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentItem = 0;
let interval;

window.addEventListener("DOMContentLoaded", () => {
  showPerson(currentItem);
  updateButtons();
  startAutoPlay();
});

const nextPerson = () => {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson(currentItem);
};

const showPerson = (person) => {
  const item = reviews[person];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  review.textContent = item.text;
};

nextBtn.addEventListener("click", () => {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson(currentItem);
  updateButtons();
});

prevBtn.addEventListener("click", () => {
  currentItem--;
  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }
  showPerson(currentItem);
  updateButtons();
});

const updateButtons = () => {
  prevBtn.style.display = currentItem === 0 ? "none" : "block";
  nextBtn.style.display = currentItem === reviews.length - 1 ? "none" : "block";
};

const startAutoPlay = () => {
  setInterval(nextPerson, 5000);
};

// Alternate hero text
document.addEventListener("DOMContentLoaded", () => {
  const alternatingText = document.querySelector(".alternating-text");
  const texts = ["Track every penny", "monitor every kobo"];
  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % texts.length;
    alternatingText.style.opacity = 0;

    setTimeout(() => {
      alternatingText.textContent = texts[currentIndex];
      alternatingText.style.opacity = 1;
    }, 500);
  }, 3000);
});

// FAQs
const questions = document.querySelectorAll(".question");

questions.forEach(function (question) {
  const btn = question.querySelector(".question-btn");

  btn.addEventListener("click", function () {
    questions.forEach(function (item) {
      if (item !== question) {
        item.classList.remove("show-text");
      }
    });
    question.classList.toggle("show-text");
  });
});
