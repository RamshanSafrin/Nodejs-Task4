const express = require('express')
const app = express()
const auth = (req, res, next) => {
    const token = req.headers.token
    console.log("Admin access:", token)
    if (!token) {
        return res.status(401).json({ error: "Unauthorized" })
    }
    if (token !== "admin123") {
        return res.status(401).json({ error: "Invalid token" })
    }
    next()
}
app.get('/', (req, res) => {
    res.status(200).json({ message: "Public route" })
})
app.get('/admin', auth, (req, res) => {
    res.status(200).json({ message: "Welcome Admin" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})