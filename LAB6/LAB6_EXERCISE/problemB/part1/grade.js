
/*
ERROR LIST:

Error 1 (grade.js, Line 5):
Used = instead of == or === for comparison.

Error 2 (grade.js, Line 9):
Used isNan instead of isNaN.

Error 3 (grade.js, Line 14):
Used && instead of || in the mark range condition.

Error 4 (grade.js, Line 28):
Used getElementByID instead of getElementById.

Error 5 (grade.js, Line 30):
Used colour instead of color.

Error 6 (grade.js, Line 38):
For loop starts at 1 instead of 0.

Error 7 (grade.js, Line 39):
The tableHTML statement is empty.

Error 8 (grade.js, Line 41):
Table row is outside the for loop and uses an invalid i.

Error 9 (grade.js, Line 42):
Used innerHtml instead of innerHTML.
*/

// Function to check student mark
function checkMark() {

    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    // Check if name is empty
    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check if mark is empty or not numeric
    if (mark.trim() === "" || isNaN(mark)) {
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

    // Display result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change result colour to green
    document.getElementById("result").style.color = "green";

    return true;
}


// Function to display grade table
function showTable() {

    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "";

    // Create table heading
    tableHTML += "<table border='1' cellpadding='10'>";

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
