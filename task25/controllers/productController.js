let products = [
    { id: 101, name: "Laptop" },
    { id: 102, name: "Phone" }
]
const getProducts = (req, res) => {
    console.log("Get products")
    res.status(200).json({ success: true, data: products })
}
const addProduct = (req, res) => {
    const { name } = req.body
    if (!name) {
        return res.status(400).json({ success: false, message: "Name required" })
    }
    const newProduct = { id: products.length + 1, name }
    products.push(newProduct)
    res.status(201).json({ success: true, message: "Product added", data: newProduct })
}
module.exports = { getProducts, addProduct }