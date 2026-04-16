const express = require('express')
const app = express()

const students = [
    { id: 1, name: "Safrin", course: "CSE", age: 21 },
    { id: 2, name: "Ramshan", course: "ECE", age: 20 },
    { id: 3, name: "Anu", course: "IT", age: 22 },
    { id: 4, name: "Priya", course: "EEE", age: 21 },
    { id: 5, name: "Ram", course: "MECH", age: 23 }
]
app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})
const valid = students.every(s => s.id && s.name && s.course && s.age)
app.get('/students', (req, res) => {
    if (!valid) 
        return res.status(400).json({ error: "Invalid student data" })
    res.status(200).json(students)
})
app.get('/students/count', (req, res) => {
    res.status(200).json({ count: students.length })
})
app.get('/students/names', (req, res) => {
    res.status(200).json(students.map(s => s.name))
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})