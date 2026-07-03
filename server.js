const express = require("express")
const app = express()

app.use(express.json())

// =====================
// MEMORY DATABASE
// =====================
const data = {}

// =====================
// HEALTH CHECK
// =====================
app.get("/", (req, res) => {
    res.send("Roblox Leaderboard API is running")
})

// =====================
// SAVE PLAYER VALUE
// =====================
app.post("/set", (req, res) => {
    const { userId, value } = req.body

    if (!userId) {
        return res.json({ ok: false, error: "no userId" })
    }

    data[userId] = Number(value) || 0

    res.json({ ok: true })
})

// =====================
// TOP 10 LEADERBOARD
// =====================
app.get("/top10", (req, res) => {

    const sorted = Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([userId, value]) => ({
            userId: Number(userId),
            value: value
        }))

    res.json(sorted)
})

// =====================
// TOP 100 LEADERBOARD
// =====================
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

// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 10000

app.listen(PORT, () => {
    console.log("Server running on port " + PORT)
})
