
const startBtn = document.getElementById("startBtn");
const playBtn = document.getElementById("playBtn");

const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const starSection = document.getElementById("starSection");
const gameSection = document.getElementById("gameSection");
const finale = document.getElementById("finale");

const gameArea = document.getElementById("gameArea");
const arrow = document.getElementById("arrow");
const heart = document.getElementById("targetHeart");
const photo = document.getElementById("photoReveal");
const hitText = document.getElementById("hitText");
const instruction = document.getElementById("aimInstruction");

const starField = document.getElementById("starField");
const starCount = document.getElementById("starCount");
const starMessage = document.getElementById("starMessage");

const finaleBtn = document.getElementById("finaleBtn");

let dragging = false;
let completed = false;

let startX = 0;
let startY = 0;
let initialX = 0;
let initialY = 0;

let caughtStars = 0;
const totalStars = 5;


// INTRO TO LETTER

startBtn.addEventListener("click", () => {

  intro.classList.add("hidden");
  letter.classList.remove("hidden");

});


// LETTER TO STAR GAME

playBtn.addEventListener("click", () => {

  letter.classList.add("hidden");
  starSection.classList.remove("hidden");

  createStars();

});


// CATCH THE STARS GAME

function createStars() {

  caughtStars = 0;

  starCount.textContent = "Stars: 0 / 5";
  starMessage.textContent = "✨ Tap the stars!";

  starField.querySelectorAll(".magic-star").forEach(star => {
    star.remove();
  });

  for (let i = 0; i < totalStars; i++) {

    const star = document.createElement("button");

    star.className = "magic-star";
    star.textContent = "⭐";
    star.type = "button";
    star.setAttribute("aria-label", "Catch star");

    star.style.left = (8 + Math.random() * 78) + "%";
    star.style.top = (12 + Math.random() * 70) + "%";

    star.addEventListener("click", () => {

      if (star.disabled) return;

      star.disabled = true;
      star.style.display = "none";

      caughtStars++;

      starCount.textContent =
        `Stars: ${caughtStars} / ${totalStars}`;

      if (caughtStars === totalStars) {

        starMessage.textContent =
          "Amazing! You caught them all! 💖";

        setTimeout(() => {

          starSection.classList.add("hidden");
          gameSection.classList.remove("hidden");

          requestAnimationFrame(resetArrow);

        }, 1200);

      } else {

        starMessage.textContent =
          "Beautiful! Keep going! ✨";

      }

    });

    starField.appendChild(star);

  }

}


// GET ARROW START POSITION

function getArrowStart() {

  const area = gameArea.getBoundingClientRect();

  const x = window.innerWidth <= 500 ? 70 : 85;
  const bottom = window.innerWidth <= 500 ? 110 : 125;

  return {
    x,
    y: area.height - bottom - arrow.offsetHeight
  };

}


// RESET ARROW

function resetArrow() {

  const pos = getArrowStart();

  arrow.style.left = pos.x + "px";
  arrow.style.top = pos.y + "px";
  arrow.style.bottom = "auto";

}


// DRAG ARROW

arrow.addEventListener("pointerdown", (e) => {

  if (completed) return;

  e.preventDefault();

  dragging = true;

  arrow.setPointerCapture(e.pointerId);

  const rect = arrow.getBoundingClientRect();
  const area = gameArea.getBoundingClientRect();

  startX = e.clientX;
  startY = e.clientY;

  initialX = rect.left - area.left;
  initialY = rect.top - area.top;

});


arrow.addEventListener("pointermove", (e) => {

  if (!dragging || completed) return;

  const area = gameArea.getBoundingClientRect();

  let x = initialX + (e.clientX - startX);
  let y = initialY + (e.clientY - startY);

  const bowStart = getArrowStart();

  // Limit pulling distance

  x = Math.max(
    bowStart.x - 110,
    Math.min(x, bowStart.x + 30)
  );

  y = Math.max(
    bowStart.y - 110,
    Math.min(y, bowStart.y + 110)
  );

  x = Math.max(
    0,
    Math.min(x, area.width - arrow.offsetWidth)
  );

  y = Math.max(
    0,
    Math.min(y, area.height - arrow.offsetHeight)
  );

  arrow.style.left = x + "px";
  arrow.style.top = y + "px";

  // Aim towards heart

  const heartRect = heart.getBoundingClientRect();
  const arrowRect = arrow.getBoundingClientRect();

  const dx =
    heartRect.left + heartRect.width / 2 -
    (arrowRect.left + arrowRect.width / 2);

  const dy =
    heartRect.top + heartRect.height / 2 -
    (arrowRect.top + arrowRect.height / 2);

  const angle = Math.atan2(dy, dx) * 180 / Math.PI;

  arrow.style.transform = `rotate(${angle}deg)`;

});


arrow.addEventListener("pointerup", () => {

  if (!dragging || completed) return;

  dragging = false;

  shootArrow();

});


arrow.addEventListener("pointercancel", () => {

  dragging = false;

});


// SHOOT ARROW

function shootArrow() {

  if (completed) return;

  completed = true;

  instruction.style.display = "none";

  const area = gameArea.getBoundingClientRect();
  const heartRect = heart.getBoundingClientRect();

  const targetX =
    heartRect.left - area.left + heartRect.width / 2;

  const targetY =
    heartRect.top - area.top + heartRect.height / 2;

  arrow.classList.add("shoot");

  arrow.style.transform = "rotate(0deg)";

  arrow.style.left = (targetX - 25) + "px";
  arrow.style.top = (targetY - 25) + "px";

  setTimeout(() => {

    arrow.style.display = "none";

    heart.classList.add("break");

    hitText.style.display = "block";

    setTimeout(() => {

      heart.style.display = "none";
      hitText.style.display = "none";

      photo.style.display = "flex";

    }, 750);

  }, 450);

}


// PHOTO TO GRAND FINALE

finaleBtn.addEventListener("click", () => {

  gameSection.classList.add("hidden");

  finale.classList.remove("hidden");

  createConfetti();

});


// CONFETTI ANIMATION

function createConfetti() {

  const emojis = ["🎉", "💖", "✨", "🌸", "🎊"];

  for (let i = 0; i < 45; i++) {

    const confetti = document.createElement("div");

    confetti.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-30px";
    confetti.style.fontSize = "22px";
    confetti.style.zIndex = "100";
    confetti.style.pointerEvents = "none";

    document.body.appendChild(confetti);

    const duration = 2500 + Math.random() * 2500;

    confetti.animate(
      [
        {
          transform: "translateY(0) rotate(0deg)",
          opacity: 1
        },
        {
          transform: "translateY(110vh) rotate(720deg)",
          opacity: 0
        }
      ],
      {
        duration: duration,
        easing: "ease-in"
      }
    );

    setTimeout(() => {
      confetti.remove();
    }, duration);

  }

}


// BACKGROUND STARS

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  stars = [];

  for (let i = 0; i < 55; i++) {

    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      alpha: Math.random()
    });

  }

}


function drawStars() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach(star => {

    ctx.beginPath();

    ctx.arc(
      star.x,
      star.y,
      star.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(220, 100, 150, ${star.alpha})`;

    ctx.fill();

  });

  requestAnimationFrame(drawStars);

}


window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawStars();
