const express = require('express')
require('dotenv').config()
const cors = require("cors");
const mongoose = require("mongoose");

const app = express()

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.DB);

// 2. Create Schema + Model
const StudentSchema = new mongoose.Schema({
    name: String,
    email: String,
});
const Student = mongoose.model("Student", StudentSchema);


// Create
app.post("/students", async (req, res) => {
    const student = new Student(req.body)
    await student.save()
    res.json(student)
});

//get all students
app.get("/students", async (req, res) => {
    const students = await Student.find()
    res.json(students)
})

//delete
app.delete("/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});


// Update
app.put("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate
    (req.params.id, req.body, { new: true });
    res.json(student);
});


app.get("/students/:id", async (req, res) => {
  const st=  await Student.findById(req.params.id);
    res.json(st);
});


app.listen(process.env.PORT, () => {
    console.log("connected")
})