
alert("Welcome to Student Academic Performance Dashboard!");

function calculatePerformance() {

    let confirmCalculate = confirm("Do you want to calculate your academic performance?");

    if (confirmCalculate == false) {
        return;
    }


    let studentName = document.getElementById("name").value;

    if (studentName == "") {
        studentName = prompt("Please enter your name:");

        if (studentName == null || studentName.trim() == "") {
            alert("Please enter your name.");
            return;
        }

        document.getElementById("name").value = studentName;
    }

    let studentId = document.getElementById("studentId").value;
    let course = document.getElementById("course").value;
    let gender = document.querySelector('input[name="gender"]:checked').value;


    let htmlMarks = Number(document.getElementById("htmlMarks").value);
    let cssMarks = Number(document.getElementById("cssMarks").value);
    let jsMarks = Number(document.getElementById("jsMarks").value);


    if (studentId == "" ||
        document.getElementById("htmlMarks").value == "" ||
        document.getElementById("cssMarks").value == "" ||
        document.getElementById("jsMarks").value == "") {

        document.getElementById("result").innerHTML =
            "Please fill in all details and marks.";

        return;
    }


    if (htmlMarks < 0 || htmlMarks > 100 ||
        cssMarks < 0 || cssMarks > 100 ||
        jsMarks < 0 || jsMarks > 100) {

        document.getElementById("result").innerHTML =
            "Error! Marks must be between 0 and 100.";

        return;
    }


    let subjects = document.querySelectorAll('input[name="subject"]:checked');

    if (subjects.length == 0) {
        document.getElementById("result").innerHTML =
            "Please select at least one subject.";

        return;
    }


    let totalMarks = htmlMarks + cssMarks + jsMarks;
    let averageMarks = totalMarks / 3;


    let grade;

    if (averageMarks >= 90) {
        grade = "A+";
    }
    else if (averageMarks >= 80) {
        grade = "A";
    }
    else if (averageMarks >= 70) {
        grade = "B";
    }
    else if (averageMarks >= 60) {
        grade = "C";
    }
    else if (averageMarks >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }


    let result = (htmlMarks >= 40 &&
                  cssMarks >= 40 &&
                  jsMarks >= 40) ? "Pass" : "Fail";



    let eligibility = (result == "Pass") ? "Eligible" : "Not Eligible";

    document.getElementById("result").innerHTML =
        "<h2>Academic Performance Result</h2>" +
        "<p><b>Name:</b> " + studentName + "</p>" +
        "<p><b>Student ID:</b> " + studentId + "</p>" +
        "<p><b>Course:</b> " + course + "</p>" +
        "<p><b>Gender:</b> " + gender + "</p>" +
        "<p><b>Selected Subjects:</b> " + subjects.length + "</p>" +
        "<hr>" +
        "<p><b>HTML Marks:</b> " + htmlMarks + "</p>" +
        "<p><b>CSS Marks:</b> " + cssMarks + "</p>" +
        "<p><b>JavaScript Marks:</b> " + jsMarks + "</p>" +
        "<p><b>Total Marks:</b> " + totalMarks + " / 300</p>" +
        "<p><b>Average Marks:</b> " + averageMarks.toFixed(2) + "</p>" +
        "<p><b>Grade:</b> " + grade + "</p>" +
        "<p><b>Result:</b> " + result + "</p>" +
        "<p><b>Next Semester:</b> " + eligibility + "</p>";
}
