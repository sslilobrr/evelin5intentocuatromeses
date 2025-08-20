
// Fecha de inicio de relación
const startDate = new Date("2024-03-20T00:00:00");

function updateMinutes() {
    const now = new Date();
    const diffInMs = now - startDate;
    const diffInMinutes = Math.floor(diffInMs / 60000);
    document.getElementById("minutes").textContent = diffInMinutes.toLocaleString();
}

updateMinutes();
setInterval(updateMinutes, 60000);

// Mostrar carta y música
const showLetterBtn = document.getElementById("showLetterBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("bg-music");

showLetterBtn.addEventListener("click", () => {
    letter.classList.remove("hidden");
    music.play();
});
