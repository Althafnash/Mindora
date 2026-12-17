require('dotenv').config();

const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
const RunCoach = require("./Backend/Coach");
// Connect frontend folder
app.use(express.static(path.join(__dirname, "../Forntend")));

app.post("/api/coach", async (req, res) => {
    try {
        const { draft, hintLevel, assignment } = req.body;

        const result = await RunCoach({
            draft,
            hintLevel,
            assignment
        });

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});