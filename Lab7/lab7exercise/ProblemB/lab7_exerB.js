
// Get all form fields
let name = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let activity = document.getElementById("activity");

// Get progress bar elements
let progressBar = document.getElementById("progressBar");
let progressText = document.getElementById("progressText");
let message = document.getElementById("message");

// Store all form fields in an array
let fields = [name, email, phone, activity];

// Function to update progress bar
function updateProgress() {

    // Count completed fields
    let completed = 0;

    for (let i = 0; i < fields.length; i++) {

        if (fields[i].value.trim() != "") {
            completed++;
        }

    }

    // Calculate progress percentage
    let percentage = completed * 25;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage
    progressText.innerHTML = percentage + "%";

    // Display message when progress reaches 100%
    if (percentage == 100) {
        message.innerHTML = "Ready to submit!";
    } else {
        message.innerHTML = "";
    }
}

// Check changes in all form fields
for (let i = 0; i < fields.length; i++) {

    fields[i].addEventListener("input", updateProgress);
    fields[i].addEventListener("change", updateProgress);

}

// Contact coach function
function contactCoach() {
    alert("Please contact our coach for more information!");
}

// Form submission
let form = document.getElementById("joinForm");

form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Display successful registration message
    alert("Thank you for joining KampusFit Club!");

    // Clear the form
    form.reset();

    // Reset progress bar
    updateProgress();

});

// Set starting progress to 0%
updateProgress();
