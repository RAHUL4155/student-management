const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors('http://localhost:5500'))
const port = 3000


const students = [
    { id: 1, name: "Rahul", course: "MERN", status: "Active" },
    { id: 2, name: "Priya", course: "Java", status: "Active" },
    { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
    { id: 4, name: "Sneha", course: "Python", status: "Active" }
];


app.get("/api/students" , (req,res)=>{
    res.status(200).json(students);
})

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
    
})