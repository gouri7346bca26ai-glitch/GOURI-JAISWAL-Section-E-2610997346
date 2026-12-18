let studentsRecords= [

    {
        id: 1,
        name: "Rahul",
        marks: 85,
        attendance: 90
    },

    {
        id: 2,
        name: "Priya",
        marks: 72,
        attendance: 85
    },

    {
        id: 3,
        name: "Aman",
        marks: 55,
        attendance: 75
    },

    {
        id: 4,
        name: "Simran",
        marks: 92,
        attendance: 95
    },

    {
        id: 5,
        name: "Arjun",
        marks: 48,
        attendance: 80
    }

];

function showRecords() {


    let student = students.find(function(s) {
        return s.id === 3;
    });

    console.log("Student with ID 3:", student);


    let names = students.map(function(s) {
        return s.name;
    });

    console.log("Student Names:", names);


    let passedStudents = students.filter(function(s) {
        return s.marks >= 60;
    });

    console.log("Students Scoring 60 or More:", passedStudents);



    console.log("Student Names and Marks:");

    students.forEach(function(s) {
        console.log(s.name + " - " + s.marks);
    });



    let totalMarks = students.reduce(function(total, s) {
        return total + s.marks;
    }, 0);

    console.log("Total Marks:", totalMarks);



    let averageMarks = students.reduce(function(total, s) {
        return total + s.marks;
    }, 0) / students.length;

    console.log("Average Marks:", averageMarks);


    let output = document.getElementById("output");

    output.innerHTML =

        "<h3>1. Student with ID 3</h3>" +
        "<p>Name: " + student.name + "</p>" +
        "<p>Marks: " + student.marks + "</p>" +
        "<p>Attendance: " + student.attendance + "%</p>" +

        "<h3>2. All Student Names</h3>" +
        "<p>" + names.join(", ") + "</p>" +

        "<h3>3. Students Scoring 60 or More</h3>" +

        passedStudents.map(function(s) {
            return "<p>" + s.name + " - " + s.marks + " Marks</p>";
        }).join("") +

        "<h3>4. All Students and Their Marks</h3>" +

        students.map(function(s) {
            return "<p>" + s.name + " - " + s.marks + " Marks</p>";
        }).join("") +

        "<h3>5. Total Marks</h3>" +
        "<p>" + totalMarks + "</p>" +

        "<h3>6. Average Marks</h3>" +
        "<p>" + averageMarks.toFixed(2) + "</p>";


    document.getElementById("result").style.display = "block";

}


let students = [

    {
        id: 1,
        name: "Rahul",
        marks: 85,
        attendance: 90
    },

    {
        id: 2,
        name: "Priya",
        marks: 72,
        attendance: 85
    },

    {
        id: 3,
        name: "Aman",
        marks: 55,
        attendance: 75
    },

    {
        id: 4,
        name: "Simran",
        marks: 92,
        attendance: 95
    },

    {
        id: 5,
        name: "Arjun",
        marks: 48,
        attendance: 80
    }

];

function showRecords() {


    let student = students.find(function(s) {
        return s.id === 3;
    });

    console.log("Student with ID 3:", student);



    let names = students.map(function(s) {
        return s.name;
    });

    console.log("Student Names:", names);


    let passedStudents = students.filter(function(s) {
        return s.marks >= 60;
    });

    console.log("Students Scoring 60 or More:", passedStudents);



    console.log("Student Names and Marks:");

    students.forEach(function(s) {
        console.log(s.name + " - " + s.marks);
    });



    let totalMarks = students.reduce(function(total, s) {
        return total + s.marks;
    }, 0);

    console.log("Total Marks:", totalMarks);



    let averageMarks = students.reduce(function(total, s) {
        return total + s.marks;
    }, 0) / students.length;

    console.log("Average Marks:", averageMarks);



    let output = document.getElementById("output");

    output.innerHTML =

        "<h3>1. Student with ID 3</h3>" +
        "<p>Name: " + student.name + "</p>" +
        "<p>Marks: " + student.marks + "</p>" +
        "<p>Attendance: " + student.attendance + "%</p>" +

        "<h3>2. All Student Names</h3>" +
        "<p>" + names.join(", ") + "</p>" +

        "<h3>3. Students Scoring 60 or More</h3>" +

        passedStudents.map(function(s) {
            return "<p>" + s.name + " - " + s.marks + " Marks</p>";
        }).join("") +

        "<h3>4. All Students and Their Marks</h3>" +

        students.map(function(s) {
            return "<p>" + s.name + " - " + s.marks + " Marks</p>";
        }).join("") +

        "<h3>5. Total Marks</h3>" +
        "<p>" + totalMarks + "</p>" +

        "<h3>6. Average Marks</h3>" +
        "<p>" + averageMarks.toFixed(2) + "</p>";



    document.getElementById("result").style.display = "block";

}
