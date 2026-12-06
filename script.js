const heartsContainer = document.getElementById("hearts");
const surpriseBtn = document.getElementById("surpriseBtn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

// Floating hearts animation
function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  heart.style.animationDuration = (4 + Math.random() * 5) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 500);

// Surprise button - Open Birthday Details Form
surpriseBtn.addEventListener("click", function() {
    window.location.href = "create.html";
});

// Close popup
closeBtn.addEventListener("click", function() {
  popup.classList.remove("show");
});

// Close popup by clicking outside
popup.addEventListener("click", function(event) {
  if (event.target === popup) {
    popup.classList.remove("show");
  }
});
