const express = require('express')
const app = express()
const items = [
    { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 },
    { id: 6 }, { id: 7 }, { id: 8 }, { id: 9 }, { id: 10 },
    { id: 11 }, { id: 12 }, { id: 13 }, { id: 14 }, { id: 15 },
    { id: 16 }, { id: 17 }, { id: 18 }, { id: 19 }, { id: 20 }
]
app.get('/items', (req, res) => {
    const page = parseInt(req.query.page)
    const limit = parseInt(req.query.limit)
    console.log("Page:", page, "Limit:", limit)
    if (isNaN(page) || isNaN(limit) || page <= 0 || limit <= 0) {
        return res.status(400).json({ error: "Invalid page or limit" })
    }
    const start = (page - 1) * limit
    const end = start + limit
    const result = items.slice(start, end)
    res.status(200).json({
        page: page,
        limit: limit,
        totalItems: items.length,
        data: result
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})