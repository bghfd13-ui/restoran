const express = require("express")
const app = express()

app.use(express.json())

let data = {} // временное хранилище (потом можно заменить на DB)

// SAVE PLAYER DATA
app.post("/set", (req, res) => {
    const { userId, value } = req.body

    if (!userId) return res.send({ ok: false })

    data[userId] = value

    res.send({ ok: true })
})

// GET TOP 10
app.get("/top10", (req, res) => {

    const sorted = Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([userId, value]) => ({
            userId: tonumber(userId),
            value: value
        }))

    res.json(sorted)
})

// GET TOP 100 (для тегов)
app.get("/top100", (req, res) => {

    const sorted = Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 100)
        .map(([userId, value], index) => ({
            userId: Number(userId),
            value: value,
            rank: index + 1
        }))

    res.json(sorted)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("Server running on port " + PORT)
})
