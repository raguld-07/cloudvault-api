const express = require("express");

const app = express();
const PORT = 3000;

// Sample vault items
const items = [
    {
        id: 1,
        title: "My First Note",
        type: "note",
        content: "Learning Node.js and Express"
    },
    {
        id: 2,
        title: "Google",
        type: "link",
        content: "https://google.com"
    },
    {
        id: 3,
        title: "Project Ideas",
        type: "note",
        content: "Build amazing projects"
    },
    {
        id: 4,
        title: "YouTube",
        type: "link",
        content: "https://youtube.com"
    },
    {
        id: 5,
        title: "Learning Express",
        type: "note",
        content: "Understanding API development"
    }
];

// GET /
app.get("/", (req, res) => {
    res.json({
        message: "CloudVault API is running"
    });
});

// GET /api/items
// Supports filtering by type
app.get("/api/items", (req, res) => {
    const type = req.query.type;

    if (type) {
        const filteredItems = items.filter(
            item => item.type === type
        );

        return res.json(filteredItems);
    }

    res.json(items);
});

// GET /api/items/:id
app.get("/api/items/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    res.json(item);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`CloudVault API running on port ${PORT}`);
});