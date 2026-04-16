const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let comments = [];

app.get("/comments", (req, res) => {
    res.json(comments);
});

app.post("/comments", (req, res) => {

    const newComment = {
        id: Date.now(),
        country: req.body.country,
        comment: req.body.comment
    };

    comments.push(newComment);

    res.status(201).json(newComment);
});

app.delete("/comments/:id", (req, res) => {

    const id = parseInt(req.params.id);

    comments = comments.filter(c => c.id !== id);

    res.json({ message: "Comentari eliminat" });
});

app.listen(PORT, () => {
    console.log(`API executant-se a http://localhost:${PORT}`);
});