import express from "express"
import dotenv from "dotenv"
dotenv.config()
import jwt from "jsonwebtoken"

const app = express()
const PORT = process.env.PORT1 || 3039

app.use(express.json())

const posts = [
    { username: "Kyle", title: "Post 1" },
    { username: "Jim", title: "Post 1" }
]

app.get('/posts', authenticateToken, (req, res) => {
    res.json(posts.filter(post => post.username === req.user.name))
})

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (token == null) return res.sendStatus(401)
    jwt.verify(token, process.env.ACCESS_TOKEN, (err, user) => {
        if (err) return res.sendStatus(403)
        req.user = user
        next()
    })
}

app.listen(PORT, () => {
    console.log(`app server running on port ${PORT}`)
})