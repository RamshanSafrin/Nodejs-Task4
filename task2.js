const express = require('express')
const app = express()

app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})
app.get('/home', (req, res) => {
    res.status(200).json({ route: "home", message: "Welcome to Home Page", timestamp: new Date().toLocaleString() })
})
app.get('/about', (req, res) => {
    res.status(200).json({ route: "about", message: "Welcome to About Page", timestamp: new Date().toLocaleString() })
})
app.get('/contact', (req, res) => {
    res.status(200).json({ route: "contact", message: "Welcome to Contact Page", timestamp: new Date().toLocaleString() })
})
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})