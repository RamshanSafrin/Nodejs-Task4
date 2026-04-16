const express = require('express')
const app = express()

app.use(express.json())
let orders = [
    { id: 5001, product: "Laptop", quantity: 1 },
    { id: 5002, product: "Phone", quantity: 2 }
]
app.get('/orders', (req, res) => {
    console.log("Get orders")
    res.status(200).json(orders)
})
app.post('/orders', (req, res) => {
    const { id, product, quantity } = req.body
    console.log("Create order")

    if (!id || !product || !quantity) {
        return res.status(400).json({ error: "All fields required" })
    }
    if (typeof quantity !== "number" || quantity <= 0) {
        return res.status(400).json({ error: "Invalid quantity" })
    }
    let exist = orders.find(o => o.id === id)
    if (exist) {
        return res.status(400).json({ error: "Order ID must be unique" })
    }
    const newOrder = { id, product, quantity }
    orders.push(newOrder)
    res.status(201).json(newOrder)
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})