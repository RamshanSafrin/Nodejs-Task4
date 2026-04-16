const express = require('express')
const app = express()

const users = [
    { username: "ramshan", email: "ramshan@mail.com", role: "student" },
    { username: "safrin", email: "safrin@mail.com", role: "admin" },
    { username: "anu", email: "anu@mail.com", role: "student" },
    { username: "priya", email: "priya@mail.com", role: "teacher" },
    { username: "kiran", email: "kiran@mail.com", role: "student" }
]
app.get('/users/:username', (req, res) => {
    const uname = req.params.username
    console.log("Requested Username:", uname)
    let user = users.find(u => u.username === uname)
    if (!user) {
        return res.status(404).json({ error: "User not found" })
    }
    res.status(200).json({
        user,
        time: new Date().toLocaleString()
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})