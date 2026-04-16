const express = require('express')
const app = express()
app.use(express.json())
const validate = (req, res, next) => {
    const { name, email } = req.body
    if (!name || !email) {
        console.log("Validation failed")
        return res.status(400).json({ error: "Name and email are required" })
    }
    next()
}
app.post('/user', validate, (req, res) => {
    res.status(200).json({ message: "User created", data: req.body })
})
app.post('/register', validate, (req, res) => {
    res.status(200).json({ message: "Registered successfully", data: req.body })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})