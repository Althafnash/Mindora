
require('dotenv').config();

const express = require("express");
const app = express();

app.use(express.json());

const RunCoach = require("../Backend/Coach");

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

module.exports = app;
