document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-intro");
    const landing = document.getElementById("landing");
    const header = document.getElementById("header");
    const content = document.getElementById("content");
    const hero = document.getElementById("hero");
  
    btn.addEventListener("click", () => {
        landing.classList.add("opacity-0", "pointer-events-none");
      
        header.classList.remove("opacity-0");
        content.classList.remove("opacity-0");
        hero.classList.remove("hidden");
      
        document.body.classList.remove("overflow-hidden");
    });
});
  