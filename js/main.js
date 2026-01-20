const btn = document.getElementById("btn-intro");
const landing = document.getElementById("landing");
const hero = document.getElementById("hero");

btn.addEventListener("click", () => {
  landing.classList.add("fade-out");

  setTimeout(() => {
    landing.style.display = "none";
    hero.classList.remove("hidden");
  }, 500);
});

const menuBtn = document.getElementById('menuBtn')
const mobileMenu = document.getElementById('mobileMenu')

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')
})
