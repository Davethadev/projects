// How it works
const steps = [
  {
    id: 1,
    title: "1. Download the App",
    text: 'Get started with RidePay by downloading the app from the Google Play Store or the Apple App Store. Search for "RidePay", hit download, and enjoy effortless payments for your rides with just a few taps.',
    img: "/images/how-it-works-image-one.png",
  },
  {
    id: 2,
    title: "2. Fund Your Account",
    text: "With RidePay, you can fund your account securely through multiple methods. Transfer money directly to your virtual account or debit your card. Choose the option that suits your preferences for hassle-free rides every time.",
    img: "/images/how-it-works-image-two.png",
  },
  {
    id: 3,
    title: "3. Pay to Drivers Four Digit Code",
    text: "RidePay introduces a revolutionary payment system where typing lengthy account numbers is a thing of the past. Drivers are allocated a unique four digit code for swift and seamless transactions. Just enter the driver's code, and instant payments are on their way, transforming your ride experience with unprecedented efficiency and convenience",
    img: "/images/how-it-works-image-three.png",
  },
];

const stepTitle = document.querySelector(".step-title");
const stepText = document.querySelector(".step-text");
const stepImage = document.querySelector(".step-image");
const navDotsContainer = document.querySelector(".nav-dots");

let currentStep = 0;

window.addEventListener("DOMContentLoaded", () => {
  createNavDots();
  showStep(currentStep);
  startAutoPlay();
});

const createNavDots = () => {
  steps.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === currentStep) {
      dot.classList.add("active");
    }
    dot.addEventListener("click", () => {
      goToStep(index);
    });
    navDotsContainer.appendChild(dot);
  });
};

const updateNavDots = () => {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    dot.classList.remove("active");
    if (index === currentStep) {
      dot.classList.add("active");
    }
  });
};

const fadeTransition = (step) => {
  const stepContainer = document.querySelector(".steps-wrapper");
  stepContainer.classList.add("fade-out");
  setTimeout(() => {
    showStep(step);
    stepContainer.classList.remove("fade-out");
    stepContainer.classList.add("fade-in");
    updateNavDots();
  }, 500);

  setTimeout(() => {
    stepContainer.classList.remove("fade-in");
  }, 1000);
};

const nextStep = () => {
  currentStep++;
  if (currentStep > steps.length - 1) {
    currentStep = 0;
  }
  fadeTransition(currentStep);
};

const goToStep = (step) => {
  currentStep = step;
  fadeTransition(step);
};

const showStep = (step) => {
  const item = steps[step];
  stepTitle.textContent = item.title;
  stepText.textContent = item.text;
  stepImage.src = item.img;
};

const startAutoPlay = () => {
  setInterval(nextStep, 5000);
};

// Alternate mobile app screens
document.addEventListener("DOMContentLoaded", () => {
  const alternatingImage = document.querySelector(".alternating-image");
  const images = [
    "/images/ridepay-app-screen-one.png",
    "/images/ridepay-app-screen-two.png",
    "/images/ridepay-app-screen-three.png",
  ];
  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    setTimeout(() => {
      alternatingImage.src = images[currentIndex];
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
