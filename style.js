window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});



const menu = document.querySelector("#menu");
const menuBtn = document.querySelector(".menu-btn");

// Toggle Menu
menuBtn.onclick = () => {
    menu.classList.toggle("active");
};

// Close menu when any menu link is clicked
document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (
        !menu.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {
        menu.classList.remove("active");
    }
});


/*==================================================
        FEATURED PRODUCTS CAROUSEL
==================================================*/

const track = document.querySelector(".carousel-track");
const cards = document.querySelectorAll(".product-card");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
let autoSlide;

/*===================================
        Card Width
===================================*/

function getCardWidth() {

    const card = cards[0];

    const style = window.getComputedStyle(track);

    const gap = parseInt(style.columnGap || style.gap) || 0;

    return card.offsetWidth + gap;

}

/*===================================
        Update Carousel
===================================*/

function updateCarousel() {

    const move = getCardWidth() * currentIndex;

    track.scrollTo({

        left: move,

        behavior: "smooth"

    });

    dots.forEach(dot => dot.classList.remove("active"));

    if (dots[currentIndex]) {

        dots[currentIndex].classList.add("active");

    }

}

/*===================================
        Next Slide
===================================*/

function nextSlide() {

    currentIndex++;

    if (currentIndex >= cards.length) {

        currentIndex = 0;

    }

    updateCarousel();

}

/*===================================
        Previous Slide
===================================*/

function prevSlide() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = cards.length - 1;

    }

    updateCarousel();

}

/*===================================
        Buttons
===================================*/

nextBtn.addEventListener("click", () => {

    nextSlide();

    restartAutoSlide();

});

prevBtn.addEventListener("click", () => {

    prevSlide();

    restartAutoSlide();

});

/*===================================
        Dots
===================================*/

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentIndex = index;

        updateCarousel();

        restartAutoSlide();

    });

});

/*===================================
        Auto Slide
===================================*/

function startAutoSlide() {

    autoSlide = setInterval(() => {

        nextSlide();

    }, 4000);

}

function stopAutoSlide() {

    clearInterval(autoSlide);

}

function restartAutoSlide() {

    stopAutoSlide();

    startAutoSlide();

}

/*===================================
      Pause on Hover
===================================*/

track.addEventListener("mouseenter", stopAutoSlide);

track.addEventListener("mouseleave", startAutoSlide);

/*===================================
        Resize
===================================*/

window.addEventListener("resize", () => {

    updateCarousel();

});

/*===================================
        Init
===================================*/

updateCarousel();

startAutoSlide();

/*==================================================
        TOUCH SWIPE SUPPORT
==================================================*/

let startX = 0;
let endX = 0;

track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

track.addEventListener("touchmove", (e) => {
    endX = e.touches[0].clientX;
});

track.addEventListener("touchend", () => {

    let distance = startX - endX;

    if (Math.abs(distance) < 50) return;

    if (distance > 0) {
        nextSlide();
    } else {
        prevSlide();
    }

    restartAutoSlide();

});


/*==================================================
        MOUSE DRAG SUPPORT
==================================================*/

let isDragging = false;
let dragStartX = 0;
let dragMoveX = 0;

track.addEventListener("mousedown", (e) => {

    isDragging = true;

    dragStartX = e.pageX;

    track.style.cursor = "grabbing";

});

window.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    dragMoveX = e.pageX;

});

window.addEventListener("mouseup", () => {

    if (!isDragging) return;

    let distance = dragStartX - dragMoveX;

    if (distance > 60) {

        nextSlide();

    }
    else if (distance < -60) {

        prevSlide();

    }

    isDragging = false;

    track.style.cursor = "grab";

    restartAutoSlide();

});


/*==================================================
        KEYBOARD SUPPORT
==================================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        nextSlide();

        restartAutoSlide();

    }

    if (e.key === "ArrowLeft") {

        prevSlide();

        restartAutoSlide();

    }

});


/*==================================================
        ACTIVE CARD EFFECT
==================================================*/

function highlightCard() {

    cards.forEach(card => {

        card.classList.remove("active");

    });

    cards[currentIndex].classList.add("active");

}

const oldUpdate = updateCarousel;

updateCarousel = function () {

    oldUpdate();

    highlightCard();

};


/*==================================================
        WISHLIST HEART
==================================================*/

document.querySelectorAll(".wishlist").forEach(btn => {

    btn.addEventListener("click", () => {

        const icon = btn.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            btn.style.background = "#ff4d4d";

            btn.style.color = "#fff";

        }
        else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            btn.style.background = "#fff";

            btn.style.color = "#ff6600";

        }

    });

});


/*==================================================
        CARD REVEAL
==================================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show-card");

        }

    });

}, {

    threshold: 0.25

});

cards.forEach(card => observer.observe(card));


/*==================================================
        OPTIONAL AUTO ACTIVE
==================================================*/

highlightCard();


/*==================================================
        END
==================================================*/


/*==============================
        DARK MODE
===============================*/

const themeBtn = document.getElementById("themeToggle");
const themeIcon = themeBtn.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeIcon.classList.replace("fa-moon", "fa-sun");

}

// Toggle

themeBtn.onclick = () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeIcon.classList.replace("fa-moon", "fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        themeIcon.classList.replace("fa-sun", "fa-moon");

        localStorage.setItem("theme", "light");

    }

}