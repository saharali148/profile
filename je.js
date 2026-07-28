// =====================================
//        SAHAR ALI PORTFOLIO JS
// =====================================

// ===============================
// Typing Effect
// ===============================

const words = [
  "Cloud Engineer",

  "AWS Learner",

  "Linux Enthusiast",

  "Python Developer",
];

let wordIndex = 0;

let charIndex = 0;

let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  let currentWord = words[wordIndex];

  if (isDeleting) {
    typing.textContent = currentWord.substring(0, charIndex--);
  } else {
    typing.textContent = currentWord.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;

    setTimeout(typeEffect, 1200);

    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;

    wordIndex++;

    if (wordIndex === words.length) {
      wordIndex = 0;
    }
  }

  setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();

// ===============================
// Generate Stars
// ===============================

const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 200; i++) {
  let star = document.createElement("span");

  star.style.position = "absolute";

  star.style.width = Math.random() * 3 + "px";

  star.style.height = star.style.width;

  star.style.background = "white";

  star.style.borderRadius = "50%";

  star.style.left = Math.random() * 100 + "%";

  star.style.top = Math.random() * 100 + "%";

  star.style.opacity = Math.random();

  star.style.animation = `twinkle ${2 + Math.random() * 4}s infinite`;

  starsContainer.appendChild(star);
}

// ===============================
// Mouse Parallax Effect
// ===============================

const cloud = document.querySelector(".cloud-box");

document.addEventListener("mousemove", (e) => {
  let x = (window.innerWidth / 2 - e.clientX) / 40;

  let y = (window.innerHeight / 2 - e.clientY) / 40;

  if (cloud) {
    cloud.style.transform = `translate(${x}px,${y}px)`;
  }
});

// ===============================
// Scroll Reveal
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    let position = section.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      section.style.opacity = "1";

      section.style.transform = "translateY(0)";
    }
  });
});

// ===============================
// Twinkle Animation
// ===============================

const style = document.createElement("style");

style.innerHTML = `


@keyframes twinkle{


0%{

opacity:.2;

}


50%{

opacity:1;

}


100%{

opacity:.2;

}


}


`;

document.head.appendChild(style);

// ===============================
// Console Message
// ===============================

console.log(
  "%c Welcome to Sahar Ali Portfolio 🚀",

  "color:#4fc3ff;font-size:20px;font-weight:bold",
);
