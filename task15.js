const express = require('express')
const app = express()
app.use(express.json())
let products = [
    { id: 101, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 102, name: "Phone", price: 20000, category: "Electronics" }
]
app.get('/products', (req, res) => {
    console.log("Get products")
    res.status(200).json(products)
})
app.post('/products', (req, res) => {
    const { id, name, price, category } = req.body
    console.log("Create product")
    if (!id || !name || !price || !category) {
        return res.status(400).json({ error: "All fields required" })
    }
    let exist = products.find(p => p.id === id)
    if (exist) {
        return res.status(400).json({ error: "ID must be unique" })
    }
    const newProduct = { id, name, price, category }
    products.push(newProduct)
    res.status(201).json({ message: "Product created successfully", product: newProduct })
})
app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { name, price, category } = req.body
    console.log("Update product", id)
    let product = products.find(p => p.id === id)
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }
    if (name) 
        product.name = name
    if (price) 
        product.price = price
    if (category) 
        product.category = category
    res.status(200).json({ message: "Product updated successfully", product })
})
app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id)
    console.log("Delete product", id)
    let index = products.findIndex(p => p.id === id)
    if (index === -1) {
        return res.status(404).json({ error: "Product not found" })
    }
    products.splice(index, 1)
    res.status(200).json({ message: "Product deleted successfully" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})