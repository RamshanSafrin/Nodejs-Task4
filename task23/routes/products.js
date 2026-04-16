const express = require('express')
const router = express.Router()
router.use((req, res, next) => {
    res.on('finish', () => {
        console.log(req.method, req.url, "-", res.statusCode)
    })
    next()
})
router.get('/', (req, res) => {
    res.status(200).json({ message: "Products API working" })
})
module.exports = router