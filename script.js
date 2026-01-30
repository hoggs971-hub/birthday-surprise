// Typing suspense text
const text = "Someone special has a birthday today… 💫";
const introText = document.getElementById("introText");
let index = 0;

function typeText() {
  if (index < text.length) {
    introText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeText, 80);
  }
}
typeText();

// Reveal button
document.getElementById("revealBtn").addEventListener("click", () => {
  document.getElementById("intro").style.display = "none";
  document.getElementById("main").classList.remove("hidden");

  const music = document.getElementById("bgMusic");
  music.play();

  addGif("panda", "pandas", "assets/panda.gif");
  addGif("teddy", "teddies", "assets/teddy.gif");
});

// Add GIF function
function addGif(className, parentId, src) {
  const img = document.createElement("img");
  img.src = src;
  img.className = className + " floating";
  document.getElementById(parentId).appendChild(img);
}
