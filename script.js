// ================================
// IMAGE ARRAY
// ================================
// Store all image paths inside an array.
// These images should exist inside the "resources" folder.
const images = [
    "resources/image1.jpg",
    "resources/image2.jpg",
    "resources/image3.webp",
    "resources/image4.jpg",
    "resources/image5.jpg"
];

// ================================
// VARIABLES
// ================================

// Keeps track of current image index
let currentIndex = 0;

// Select the image element from HTML
let slideImage = document.getElementById("slideImage");

// Select the dots container from HTML
let dotsContainer = document.getElementById("dotsContainer");


// ================================
// FUNCTION: showSlide()
// ================================
// Displays image based on given index
function showSlide(index) {

    // First make image invisible (fade out effect)
    slideImage.style.opacity = 0;

    // After small delay, change image source
    setTimeout(() => {
        slideImage.src = images[index];  // Set new image
        slideImage.style.opacity = 1;    // Fade in effect
    }, 300);

    // Update active dot indicator
    updateDots();
}


// ================================
// FUNCTION: nextSlide()
// ================================
// Moves to next image
function nextSlide() {

    currentIndex++; // Increase index

    // If index exceeds array length, go back to first image
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}


// ================================
// FUNCTION: prevSlide()
// ================================
// Moves to previous image
function prevSlide() {

    currentIndex--; // Decrease index

    // If index goes below 0, go to last image
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showSlide(currentIndex);
}


// ================================
// FUNCTION: createDots()
// ================================
// Creates navigation dots dynamically
function createDots() {

    // Loop through images array
    images.forEach((_, index) => {

        let dot = document.createElement("span"); // Create dot
        dot.classList.add("dot"); // Add dot class

        // When user clicks dot, show that image
        dot.onclick = () => {
            currentIndex = index;
            showSlide(currentIndex);
        };

        dotsContainer.appendChild(dot); // Add dot to container
    });
}


// ================================
// FUNCTION: updateDots()
// ================================
// Highlights current active dot
function updateDots() {

    let dots = document.querySelectorAll(".dot");

    // Remove active class from all dots
    dots.forEach(dot => dot.classList.remove("active"));

    // Add active class to current dot
    dots[currentIndex].classList.add("active");
}


// ================================
// AUTOMATIC SLIDESHOW
// ================================
// Automatically change slide every 3 seconds
setInterval(() => {
    nextSlide();
}, 3000);


// ================================
// INITIALIZE SLIDER
// ================================

// Create dots when page loads
createDots();

// Show first image initially
showSlide(currentIndex);
