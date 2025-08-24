// 🌟 Typing Animation
const typingElement = document.getElementById("typing");
const roles = ["Web Developer", "UI/UX Designer", "Data Enthusiast", "Problem Solver"];
let index = 0, charIndex = 0, currentRole = "";

function typeEffect() {
  if (charIndex < roles[index].length) {
    currentRole += roles[index][charIndex];
    typingElement.textContent = currentRole;
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}
function eraseEffect() {
  if (charIndex > 0) {
    currentRole = currentRole.slice(0, -1);
    typingElement.textContent = currentRole;
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(typeEffect, 200);
  }
}
typeEffect();
