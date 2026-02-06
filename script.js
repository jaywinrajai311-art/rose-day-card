function toggleCard() {
  const card = document.querySelector(".card");
  card.classList.toggle("open");
}
// 🌹 Falling Rose Petals Animation
const petalsContainer = document.getElementById("petals-container");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.innerHTML = "🌹";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (Math.random() * 3 + 4) + "s";
  petal.style.fontSize = (Math.random() * 15 + 15) + "px";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 8000);
}

setInterval(createPetal, 300);
