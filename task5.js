const express = require('express')
const app = express()
const products = [
    { id: 101, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 102, name: "Shirt", price: 1200, category: "Clothing" },
    { id: 103, name: "Phone", price: 20000, category: "Electronics" },
    { id: 104, name: "Book", price: 500, category: "Education" },
    { id: 105, name: "Watch", price: 3000, category: "Accessories" }
]
app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})
app.get('/api/products', (req, res) => {
    for (let p of products) {
        if (typeof p.price !== "number") {
            return res.status(400).json({ error: "Price must be a number" })
        }
    }
    let sorted = products.sort((a, b) => a.name.localeCompare(b.name))
    res.status(200).json({
        totalProducts: sorted.length,
        products: sorted
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})