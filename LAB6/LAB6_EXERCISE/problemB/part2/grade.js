
/*
ERROR LIST:

Error 1: Used = instead of === for comparison.
Error 2: Used isNan instead of isNaN.
Error 3: Used && instead of ||.
Error 4: Used getElementByID instead of getElementById.
Error 5: Used colour instead of color.
Error 6: For loop started at 1 instead of 0.
Error 7: Table row statement was empty.
Error 8: Table row was outside the for loop.
Error 9: Used innerHtml instead of innerHTML.
*/

// Function to check student mark
function checkMark() {

    let name = document.getElementById("name").value;
    let mark = document.getElementById("mark").value;

    // Check if name is empty
    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    // NEW: Check if mark field is empty
    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if mark is numeric
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    // Check mark range
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine student grade
    let grade;

    if (mark >= 80) {
        grade = "A";
    }

    else if (mark >= 65) {
        grade = "B";
    }

    else if (mark >= 50) {
        grade = "C";
    }

    else {
        grade = "F";
    }

    // Display student result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // NEW: Change result colour according to grade
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    }

    else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    }

    else {
        document.getElementById("result").style.color = "red";
    }

    // NEW: Display date and time when grade is checked
    let currentDate = new Date();

    document.getElementById("checkTime").innerHTML =
        "Checked on: " + currentDate;

    return true;
}


// Function to display grade table
function showTable() {

    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "";

    // Create table heading
    tableHTML += "<table>";

    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    // Loop through all grades
    for (let i = 0; i < grades.length; i++) {

        tableHTML += "<tr>";

        tableHTML += "<td>" + grades[i] + "</td>";

        tableHTML += "<td>" + ranges[i] + "</td>";

        tableHTML += "</tr>";
    }

    tableHTML += "</table>";

    // Display grade table
    document.getElementById("tableContainer").innerHTML = tableHTML;
}


// NEW: Function to generate random mark
function randomMark() {

    // Generate random whole number from 0 to 100
    let randomNumber = Math.floor(Math.random() * 101);

    // Put random number into mark input field
    document.getElementById("mark").value = randomNumber;
}
