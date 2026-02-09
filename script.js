const toggleBtn = document.getElementById("toggle");
const scene = document.getElementById("scene");
const greeting = document.getElementById("greeting");
const statusText = document.getElementById("status");
const footerText = document.getElementById("footer-text");

function updateText(isNight) {
  if (isNight) {
    greeting.textContent = "Good evening 🌙";
    statusText.textContent = "It's currently nighttime.";
    footerText.textContent = "Night mode active";
    toggleBtn.textContent = "Switch to Day ☀️";
  } else {
    greeting.textContent = "Good morning ☀️";
    statusText.textContent = "It's currently daytime.";
    footerText.textContent = "Day mode active";
    toggleBtn.textContent = "Switch to Night 🌙";
  }
}

toggleBtn.addEventListener("click", () => {
  scene.classList.toggle("night");
  scene.classList.toggle("day");
  const isNight = scene.classList.contains("night");
  updateText(isNight);
});

const hour = new Date().getHours();
const isNightTime = hour >= 18 || hour < 6;

if (isNightTime) {
  scene.classList.add("night");
  scene.classList.remove("day");
}

updateText(isNightTime);

const timeElement = document.getElementById("time-text");

function updateTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  timeElement.textContent = `${hours}:${minutes}:${seconds}`;
}

updateTime();
setInterval(updateTime, 1000);


