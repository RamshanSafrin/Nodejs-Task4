const express = require('express')
const app = express()
app.get('/', (req, res) => {
    res.status(200).json({ message: "Home route" })
})
app.get('/error', (req, res, next) => {
    next(new Error("Something went wrong"))
})
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" })
})
app.use((err, req, res, next) => {
    console.log(err.message)
    res.status(500).json({ error: err.message })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})