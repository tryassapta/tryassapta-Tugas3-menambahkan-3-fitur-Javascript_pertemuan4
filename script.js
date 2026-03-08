// DARK MODE
const darkToggle = document.getElementById("theme-icon");
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
});

// STICKY NAVBAR
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        navbar.style.boxShadow = "0 6px 25px rgba(0,0,0,0.1)";
        navbar.style.padding = "14px 50px";
    } else {
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
        navbar.style.padding = "18px 50px";
    }
});

// SMOOTH SCROLL
document.querySelectorAll("nav a").forEach(link=>{
    link.addEventListener("click", function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});