let progress = 0;
const progressBar = document.getElementById("progress-bar");
const percentText = document.getElementById("percent");
const snail = document.querySelector(".snail");
const completion = document.getElementById("completion");

const loading = setInterval(() => {
  if (progress >= 100) {
    clearInterval(loading);
    percentText.style.display = "none"; // Oculta porcentaje
    completion.classList.remove("hidden"); // Muestra Full Code + logo
  } else {
    progress++;
    progressBar.style.width = progress + "%";
    percentText.textContent = progress + "%";

    // Posición del caracol al final de la barra
    snail.style.right = (100 - progress) * 0.8 + "px";
  }
}, 100); // velocidad