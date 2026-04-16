const express = require('express')
const app = express()

const auth = (req, res, next) => {
    const token = req.headers.token
    console.log("Token:", token)
    if (!token) {
        return res.status(401).json({ message: "Unauthorized access" })
    }
    if (token !== "12345") {
        return res.status(403).json({ message: "Invalid token" })
    }
    next()
}
app.get('/', (req, res) => {
    res.status(200).json({ message: "Public route" })
})
app.get('/dashboard', auth, (req, res) => {
    res.status(200).json({ message: "Welcome to dashboard" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})