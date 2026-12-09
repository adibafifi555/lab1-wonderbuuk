// JavaScript for Hanisah Event Space

// 4. Automatic slideshow
var images = [
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
];

var imageNumber = 0;

function showSlide() {
    document.getElementById("slideImage").src = images[imageNumber];
}

function nextSlide() {
    imageNumber++;

    if (imageNumber >= images.length) {
        imageNumber = 0;
    }

    showSlide();
}

function previousSlide() {
    imageNumber--;

    if (imageNumber < 0) {
        imageNumber = images.length - 1;
    }

    showSlide();
}

// Change image automatically every 4 seconds
setInterval(nextSlide, 4000);


// 6. Progress bar
window.onscroll = function() {
    var pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    var currentPosition = document.documentElement.scrollTop;
    var percentage = (currentPosition / pageHeight) * 100;

    document.getElementById("progressBar").style.width = percentage + "%";
};


// 7. Collapsible FAQ section
var questions = document.getElementsByClassName("question");

for (var i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function() {
        var answer = this.nextElementSibling;

        if (answer.style.display == "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
}


// Form message
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var customerName = document.getElementById("name").value;

    document.getElementById("formMessage").innerHTML =
        "Thank you " + customerName + ". Your form has been submitted.";

    this.reset();
});
