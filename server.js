const express = require("express");
const app = express();

app.use(express.json());

// fake database
let data = {
  "123": { coins: 100, level: 5 }
};

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.json(data[id] || { coins: 0, level: 1 });
});

app.post("/user/:id", (req, res) => {
  const id = req.params.id;
  data[id] = req.body;
  res.json({ ok: true });
});

app.listen(3000, () => console.log("API running"));
