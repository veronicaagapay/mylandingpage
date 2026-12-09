const imagecarrousel = document.querySelectorAll(".hero-slide");
const carrouseldots = document.querySelectorAll(".hero-dot");
const previousImage = document.getElementById("heroPrev");
const nextImage = document.getElementById("heroNext");

let currentImage = 0;

nextImage.addEventListener("click", function() {

    for (let i = 0; i < imagecarrousel.length; i++) {
        imagecarrousel[i].style.opacity = "0";
        carrouseldots[i].style.opacity = "0.5";
    }

    currentImage = (currentImage + 1) % imagecarrousel.length;

    imagecarrousel[currentImage].style.opacity = "1";
    carrouseldots[currentImage].style.opacity = "1";

});

previousImage.addEventListener("click", function() {

    for (let i = 0; i < imagecarrousel.length; i++) {
        imagecarrousel[i].style.opacity = "0";
        carrouseldots[i].style.opacity = "0.5";
    }

    currentImage = (currentImage - 1 + imagecarrousel.length) % imagecarrousel.length;

    imagecarrousel[currentImage].style.opacity = "1";
    carrouseldots[currentImage].style.opacity = "1";

});

for (let i = 0; i < carrouseldots.length; i++) {

    carrouseldots[i].addEventListener("click", function() {

        for (let j = 0; j < imagecarrousel.length; j++) {
            imagecarrousel[j].style.opacity = "0";
            carrouseldots[j].style.opacity = "0.5";
        }

        currentImage = i;

        imagecarrousel[currentImage].style.opacity = "1";
        carrouseldots[currentImage].style.opacity = "1";

    });

}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
    } else {
        navLinks.classList.add("active");
    }

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});