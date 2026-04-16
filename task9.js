const express = require('express')
const app = express()

const products = [
    { id: 101, name: "Laptop", category: "electronics" },
    { id: 102, name: "Shirt", category: "clothing" },
    { id: 103, name: "Phone", category: "electronics" },
    { id: 104, name: "Book", category: "education" },
    { id: 105, name: "Watch", category: "accessories" }
]
app.get('/search', (req, res) => {
    const name = req.query.name
    const category = req.query.category
    console.log("Search:", name, category)
    if (!name && !category) {
        return res.status(400).json({ error: "No query provided" })
    }
    let result = products
    if (name) {
        result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()))
    }
    if (category) {
        result = result.filter(p => p.category.toLowerCase() === category.toLowerCase())
    }
    res.status(200).json({
        resultCount: result.length,
        products: result
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})