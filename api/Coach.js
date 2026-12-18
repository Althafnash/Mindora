
const RunCoach = require("../Backend/Coach");

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { draft, hintLevel, assignment } = req.body;

        const result = await RunCoach({
            draft,
            hintLevel,
            assignment
        });

        return res.status(200).json(result);

    } catch (error) {
        console.error("Coach API Error:", error);

        return res.status(500).json({
            error: error.message
        });
    }
};
