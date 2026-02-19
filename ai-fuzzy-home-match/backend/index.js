const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

let homes = [];
let users = [];

app.post("/preferences", (req, res) => {
    const { userId, preferences } = req.body;
    users.push({ userId, preferences });
    res.json({ success: true });
});

app.get("/homes", (req, res) => {
    const result = homes.map(h => ({
        ...h,
        match: Math.random().toFixed(2)
    }));
    res.json(result);
});

app.listen(port, () => console.log(\Backend running on port \\));
