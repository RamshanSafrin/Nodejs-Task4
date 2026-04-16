const express = require('express')
const app = express()
const products = [
    { id: 101, name: "Laptop", price: 50000 },
    { id: 102, name: "Shirt", price: 1200 },
    { id: 103, name: "Phone", price: 20000 },
    { id: 104, name: "Book", price: 500 },
    { id: 105, name: "Watch", price: 3000 }
]
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id)
    console.log("Requested ID:", id)
    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID" })
    }
    let product = products.find(p => p.id === id)
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }
    res.status(200).json({
        product,
        time: new Date().toLocaleString()
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})