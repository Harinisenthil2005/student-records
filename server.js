const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// 👉 THIS IS THE MAGIC LINE: It forces the JSON to be "Pretty Printed" with 4 spaces
app.set('json spaces', 4); 

app.use(bodyParser.json());

// Your student data
let students = [
    {
        id: "d193b75d-abf4-41d9-9f90-08032f543790",
        name: "Alice Johnson",
        age: 20,
        course: "Computer Science",
        email: "alice@university.edu",
        gpa: 3.8,
        enrolledAt: "2023-09-01T00:00:00.000Z"
    },
    {
        id: "6dd0416e-34cb-4099-b807-b3cfbf04a9bb",
        name: "Bob Smith",
        age: 22,
        course: "Mathematics",
        email: "bob@university.edu",
        gpa: 3.5,
        enrolledAt: "2022-09-01T00:00:00.000Z"
    },
    {
        id: "71a8fab5-14b1-4543-920c-e12f485327d4",
        name: "Clara Diaz",
        age: 21,
        course: "Physics",
        email: "clara@university.edu",
        gpa: 3.9,
        enrolledAt: "2023-01-15T00:00:00.000Z"
    }
];

// Main Route to view students
app.get("/api/students", (req, res) => {
    res.json({
        success: true,
        count: students.length,
        data: students
    });
});

// Post route to add students
app.post("/api/add-student", (req, res) => {
    const { name, age, course, email, gpa } = req.body;
    
    const newStudent = {
        id: require("crypto").randomUUID(), 
        name,
        age,
        course,
        email,
        gpa,
        enrolledAt: new Date().toISOString()
    };
    
    students.push(newStudent);
    res.json({
        success: true,
        message: "Student added successfully",
        student: newStudent
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/api/students`);
});