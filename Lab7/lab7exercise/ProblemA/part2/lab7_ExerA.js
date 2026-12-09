// ========================================
// 1. AUTOMATIC SLIDESHOW
// ========================================

// Store the current slideshow image number
let slideIndex = 0;

// Display the slideshow images one at a time
function showSlides() {
    // Select all images with the class name "slides"
    let slides = document.querySelectorAll(".slides");

    // Hide all slideshow images
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next image
    slideIndex++;

    // Return to the first image after the last image
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current image
    slides[slideIndex - 1].style.display = "block";

    // Change the image every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start the automatic slideshow
showSlides();


// ========================================
// 2. VOLUNTEER REGISTRATION PROGRESS
// ========================================

// Set the starting registration progress to 60%
let progress = 60;

// Get the required HTML elements
let progressBar = document.getElementById("progressBar");
let progressText = document.getElementById("progressText");
let joinBtn = document.getElementById("joinBtn");
let resetBtn = document.getElementById("resetBtn");
let fullMessage = document.getElementById("fullMessage");

// Update the progress bar, percentage and registration message
function updateProgress() {
    // Change the progress bar width
    progressBar.style.width = progress + "%";

    // Display the percentage as text
    progressText.textContent = progress + "%";

    // Check whether registration has reached 100%
    if (progress >= 100) {
        // Display the registration full message
        fullMessage.textContent = "Registration full!";

        // Disable the Join button
        joinBtn.disabled = true;
    } else {
        // Clear the registration full message
        fullMessage.textContent = "";

        // Allow users to click the Join button
        joinBtn.disabled = false;
    }
}

// Increase progress by 10% when Join is clicked
joinBtn.addEventListener("click", function() {
    if (progress < 100) {
        progress += 10;

        // Update the displayed progress
        updateProgress();
    }
});

// Reset progress to 60% when Reset is clicked
resetBtn.addEventListener("click", function() {
    progress = 60;

    // Update the progress bar and enable the Join button
    updateProgress();
});

// Display the starting progress when the page loads
updateProgress();


// ========================================
// 3. FAQ OPEN AND CLOSE INDEPENDENTLY
// ========================================

// Select all FAQ question buttons
let questions = document.querySelectorAll(".question");

// Add a separate click event to each question
questions.forEach(function(question) {
    question.addEventListener("click", function() {
        // Get the answer immediately after the clicked question
        let answer = question.nextElementSibling;

        // Open the answer if closed, or close it if open
        answer.classList.toggle("open");
    });
});
