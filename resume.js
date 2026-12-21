// DOM queries

let modeButton = document.querySelector("#mode-button");
let pageBody = document.querySelector("body");

function changeMode() {
  let isDark = pageBody.classList.toggle("dark-mode");
  modeButton.setAttribute("aria-pressed", String(isDark));
}

modeButton.addEventListener("click", changeMode);
