
const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

function displayData() {

    const dept = document.getElementById("department").value;

    // Using filter() to get department students
    const filteredStudents = enrollments.filter(
        student => student.department === dept
    );

    // Display student records
    let tableData = "";

    filteredStudents.forEach(student => {
        tableData += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML = tableData;

    // Using map() to get student names
    const names = filteredStudents.map(
        student => student.studentName
    );

    document.getElementById("selectedDept").innerText = dept;
    document.getElementById("studentNames").innerText = names.join(", ");

    // Using reduce() to count enrolled students
    const total = filteredStudents.reduce(
        (count, student) => {
            return student.status === "Enrolled" ? count + 1 : count;
        }, 0
    );

    document.getElementById("totalEnrolled").innerText = total;

    // Using filter() for JavaScript students
    const jsStudents = enrollments.filter(
        student => student.courseName === "JavaScript"
    );

    // Using map() to display JavaScript student names
    const jsNames = jsStudents.map(
        student => student.studentName
    );

    document.getElementById("jsStudents").innerText =
        jsNames.join(", ");

    // Using reduce() to count JavaScript enrollments
    const jsTotal = jsStudents.reduce(
        (count, student) => {
            return student.status === "Enrolled" ? count + 1 : count;
        }, 0
    );

    document.getElementById("jsCount").innerText = jsTotal;
}

// Display initial data
displayData();
