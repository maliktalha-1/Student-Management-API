const express = require("express");

const app = express();

app.use(express.json());

const students = [];

// Middleware

function authMiddleware(req, res, next) {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    next();
}

// Create Student

app.post("/students", authMiddleware, (req, res) => {

    const { id, name, course, batch } = req.body;

    if (!id || !name || !course || !batch) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    students.push({
        id,
        name,
        course,
        batch
    });

    res.status(201).json({
        message: "Student created successfully"
    });

});

// Get All Students

app.get("/students", (req, res) => {

    const searchName = req.query.name;

    if (searchName) {

        const filteredStudents = students.filter(student =>
            student.name.toLowerCase().includes(searchName.toLowerCase())
        );

        return res.json(filteredStudents);
    }

    res.json(students);

});

// Get Student By ID

app.get("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);

});

// Update Student

app.put("/students/:id", authMiddleware, (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name || student.name;
    student.course = req.body.course || student.course;
    student.batch = req.body.batch || student.batch;

    res.status(200).json({
        message: "Student updated successfully"
    });

});

// Delete Student

app.delete("/students/:id", authMiddleware, (req, res) => {

    const id = parseInt(req.params.id);

    const index = students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });

});

app.listen(3000, () => {
    console.log("Server Running");
});