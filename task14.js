const express = require('express')
const app = express()
app.use(express.json())
let users = [
    { id: 1, name: "Sai", email: "sai@mail.com" },
    { id: 2, name: "Ravi", email: "ravi@mail.com" }
]
app.get('/users', (req, res) => {
    console.log("Get users")
    res.status(200).json(users)
})
app.post('/users', (req, res) => {
    const { name, email } = req.body
    console.log("Create user")
    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" })
    }
    const newUser = { id: users.length + 1, name, email }
    users.push(newUser)
    res.status(201).json({ message: "User created successfully", user: newUser })
})
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { name, email } = req.body
    console.log("Update user", id)
    let user = users.find(u => u.id === id)
    if (!user) {
        return res.status(404).json({ error: "User not found" })
    }
    if (name) user.name = name
    if (email) user.email = email
    res.status(200).json({ message: "User updated successfully", user })
})
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    console.log("Delete user", id)
    let index = users.findIndex(u => u.id === id)
    if (index === -1) {
        return res.status(404).json({ error: "User not found" })
    }
    users.splice(index, 1)
    res.status(200).json({ message: "User deleted successfully" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})