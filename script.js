
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
}

const slideshowImage = document.getElementById("slideshowImage");

if (slideshowImage) {
    const images = [
        { src: "images/bungalowstrand.webp", alt: "Bungalow vid stranden" },
        { src: "images/uteplats.webp", alt: "Uteplats vid bungalow" },
        { src: "images/bungalow1.webp", alt: "Bungalows på stranden" },
        { src: "images/bungalow4.webp", alt: "Bungalow i naturen" }
    ];

    let index = 0;
    let interval;

    function nextImage() {
        index = (index + 1) % images.length;
        slideshowImage.src = images[index].src;
        slideshowImage.alt = images[index].alt;
    }

    function startSlideshow() {
        interval = setInterval(nextImage, 3000);
    }

    function stopSlideshow() {
        clearInterval(interval);
    }

    slideshowImage.addEventListener("mouseenter", stopSlideshow);
    slideshowImage.addEventListener("mouseleave", startSlideshow);

    startSlideshow();
}


const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Ditt meddelande har skickats!");
        contactForm.reset();
    });
}

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Din bokning är skickad!");
        bookingForm.reset();
    });
}

const startDate = document.getElementById("ankomst");
const endDate = document.getElementById("avresa");

const today = new Date().toISOString().split("T")[0];

if (startDate && endDate) {
    startDate.min = today;
    endDate.min = today;

    startDate.addEventListener("change", () => {
        endDate.min = startDate.value;
    });
}