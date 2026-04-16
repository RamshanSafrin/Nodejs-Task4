const express = require('express')
const router = express.Router()
const auth = (req, res, next) => {
    const token = req.headers.token
    console.log("Admin access attempt:", token)

    if (!token) {
        return res.status(401).json({ error: "Unauthorized" })
    }

    if (token !== "admin123") {
        return res.status(403).json({ error: "Invalid token" })
    }

    next()
}
router.use(auth)
router.get('/dashboard', (req, res) => {
    res.status(200).json({ message: "Access granted to admin dashboard" })
})
module.exports = router