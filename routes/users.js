const express = require('express')
const router = express.Router()
router.use((req, res, next) => {
    console.log("User route:", req.method, req.url)
    next()
})
router.get('/', (req, res) => {
    res.status(200).json({ message: "User routes working" })
})
router.get('/list', (req, res) => {
    res.status(200).json({ users: ["Sai", "Ravi", "Anu"] })
})
module.exports = router
