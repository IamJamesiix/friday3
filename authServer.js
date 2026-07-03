import express from "express"
import dotenv from "dotenv"
dotenv.config()
import jwt from "jsonwebtoken"

const app = express()
const PORT = process.env.PORT2 || 4039

app.use(express.json())

let refreshTokens = []

app.post('/token', (req, res) => {
    const token = req.body.token
    if (token == null) return res.sendStatus(401)
    if (!refreshTokens.includes(token)) return res.sendStatus(403)
    jwt.verify(token, process.env.REFRESH_TOKEN, (err, user) => {
        if (err) return res.sendStatus(403)
        const accessToken = generateAccessToken({ name: user.name })
        res.json({ accessToken: accessToken })
    })
})

app.delete('/logout', (req, res) => {
    refreshTokens = refreshTokens.filter(token => token !== req.body.token)
    res.sendStatus(204)
})

app.post('/login', (req, res) => {
    const username = req.body.username
    const user = { name: username }
    const accessToken = generateAccessToken(user)
    const newRefreshToken = jwt.sign(user, process.env.REFRESH_TOKEN)
    refreshTokens.push(newRefreshToken)
    res.json({ accessToken: accessToken, refreshToken: newRefreshToken })
})

function generateAccessToken(user) {
    return jwt.sign(user, process.env.ACCESS_TOKEN, { expiresIn: '2m' })
}

app.listen(PORT, () => {
    console.log(`auth server running on port ${PORT}`)
})