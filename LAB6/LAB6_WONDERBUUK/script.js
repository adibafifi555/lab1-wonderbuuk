// Questions Array
let questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Text Mark Language", "Home Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used to style a web page?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        question: "Which tag is used to link a JavaScript file?",
        options: ["<link>", "<js>", "<script>", "<style>"],
        answer: "<script>"
    },
    {
        question: "Which CSS property changes the text color?",
        options: ["font-color", "text-color", "color", "background"],
        answer: "color"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "dim"],
        answer: "var"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let selectedAnswer = "";

// Shuffle the questions randomly
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = questions[i];
        questions[i] = questions[j];
        questions[j] = temp;
    }
}

// Countdown timer for each question
function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("timer").textContent = "Time: " + timeLeft + "s";

    timer = setInterval(function () {
        timeLeft--;
        document.getElementById("timer").textContent = "Time: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer(); // time up, check whatever is selected
        }
    }, 1000);
}

// Show the current question and options
function displayQuestion() {
    let q = questions[currentQuestion];
    selectedAnswer = "";

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;
    document.getElementById("question").textContent = q.question;
    document.getElementById("feedback").textContent = "";

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        let btn = document.createElement("button");
        btn.textContent = q.options[i];
        btn.className = "option";
        btn.onclick = function () {
            // remove selected from other options
            let allOptions = document.querySelectorAll(".option");
            allOptions.forEach(function (opt) {
                opt.classList.remove("selected");
            });
            btn.classList.add("selected");
            selectedAnswer = q.options[i];
        };
        optionsDiv.appendChild(btn);
    }

    document.getElementById("submit-btn").classList.remove("hidden");
    document.getElementById("next-btn").classList.add("hidden");
}

// Check if the answer is correct and update score
function checkAnswer() {
    clearInterval(timer);
    let q = questions[currentQuestion];
    let feedback = document.getElementById("feedback");

    if (selectedAnswer === "" && timeLeft > 0) {
        feedback.textContent = "Please choose an answer first!";
        feedback.className = "wrong-text";
        startTimerContinue();
        return;
    }

    if (selectedAnswer === q.answer) {
        score++;
        feedback.textContent = "Correct! Well done.";
        feedback.className = "correct-text";
    } else if (selectedAnswer === "") {
        feedback.textContent = "Time's up! The correct answer is: " + q.answer;
        feedback.className = "wrong-text";
    } else {
        feedback.textContent = "Incorrect! The correct answer is: " + q.answer;
        feedback.className = "wrong-text";
    }

    // show correct and wrong colors, disable options
    let allOptions = document.querySelectorAll(".option");
    allOptions.forEach(function (opt) {
        opt.disabled = true;
        if (opt.textContent === q.answer) {
            opt.classList.add("correct");
        } else if (opt.textContent === selectedAnswer) {
            opt.classList.add("wrong");
        }
    });

    document.getElementById("score").textContent = "Score: " + score;
    document.getElementById("submit-btn").classList.add("hidden");
    document.getElementById("next-btn").classList.remove("hidden");
}

// Continue the timer without resetting (used when no answer chosen)
function startTimerContinue() {
    timer = setInterval(function () {
        timeLeft--;
        document.getElementById("timer").textContent = "Time: " + timeLeft + "s";
        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer();
        }
    }, 1000);
}

// Go to next question, reset timer
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

// Show final score
function endQuiz() {
    document.getElementById("quiz-section").classList.add("hidden");
    document.getElementById("start-section").classList.remove("hidden");
    document.getElementById("start-section").innerHTML =
        "<h2>Quiz Finished!</h2><p>Thanks for playing.</p>";
    document.getElementById("score").textContent =
        "Your final score: " + score + " / " + questions.length;
    document.getElementById("restart-btn").classList.remove("hidden");
}

// Start the quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("score").textContent = "Score: 0";
    document.getElementById("restart-btn").classList.add("hidden");
    document.getElementById("start-section").classList.add("hidden");
    document.getElementById("quiz-section").classList.remove("hidden");

    shuffleQuestions();
    displayQuestion();
    startTimer();
}
