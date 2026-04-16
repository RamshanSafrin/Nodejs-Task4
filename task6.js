const express = require('express')
const app = express()

app.use((req, res, next) => {
    const time = new Date().toLocaleString()
    res.on('finish', () => {
        console.log(req.method, req.url, "-", res.statusCode, "-", time)
    })
    next()
})
app.get('/', (req, res) => {
    res.status(200).json({ message: "Home" })
})
app.get('/api/test', (req, res) => {
    res.status(200).json({ message: "Test route" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})