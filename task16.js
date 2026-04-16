const express = require('express')
const app = express()
app.use(express.json())
let posts = [
    { id: 1, title: "Intro", content: "Basics", author: "Sai" },
    { id: 2, title: "Node", content: "Server", author: "Ravi" }
]
app.get('/posts', (req, res) => {
    console.log("Get posts")
    res.status(200).json(posts)
})
app.post('/posts', (req, res) => {
    const { id, title, content, author } = req.body
    console.log("Create post")
    if (!id || !title || !content || !author) {
        return res.status(400).json({ error: "All fields required" })
    }
    let exist = posts.find(p => p.id === id)
    if (exist) {
        return res.status(400).json({ error: "ID must be unique" })
    }
    const newPost = { id, title, content, author }
    posts.push(newPost)
    res.status(201).json({ message: "Post created successfully", post: newPost })
})

app.put('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { title, content, author } = req.body
    console.log("Update post", id)
    let post = posts.find(p => p.id === id)
    if (!post) {
        return res.status(404).json({ error: "Post not found" })
    }
    if (title) 
        post.title = title
    if (content)
         post.content = content
    if (author) 
        post.author = author
    res.status(200).json({ message: "Post updated successfully", post })
})
app.delete('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id)
    console.log("Delete post", id)
    let index = posts.findIndex(p => p.id === id)
    if (index === -1) {
        return res.status(404).json({ error: "Post not found" })
    }
    posts.splice(index, 1)
    res.status(200).json({ message: "Post deleted successfully" })
})
app.listen(3000, () => {
    console.log("Server running on port 3000")
})