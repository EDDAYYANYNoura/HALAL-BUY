let compteur = 0;

function ajouterPanier() {
    compteur++;
    document.getElementById("count").textContent = compteur;
}
let slides = document.querySelectorAll(".carousel-item");
let current = 0;

function showSlide(index) {
    slides.forEach((slide,i)=>slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    current = (current+1) % slides.length;
    showSlide(current);
}

function prevSlide() {
    current = (current-1+slides.length) % slides.length;
    showSlide(current);
}

// Auto slide toutes les 4 secondes
setInterval(() => { nextSlide(); }, 4000);

// Initial
showSlide(current);