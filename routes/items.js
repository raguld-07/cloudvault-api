
const express = require("express");
const router = express.Router();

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

// Validate item input
function validateItem(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Request body must be a JSON object";
    }

    if (
        typeof body.title !== "string" ||
        body.title.trim().length === 0
    ) {
        return "Title is required";
    }

    if (body.title.trim().length >= 100) {
        return "Title must be under 100 characters";
    }

    if (body.type !== "note" && body.type !== "link") {
        return "Type must be note or link";
    }

    if (body.type === "link") {
        if (
            typeof body.content !== "string" ||
            !body.content.startsWith("http")
        ) {
            return "Link content must start with http";
        }
    }

    if (
        body.type === "note" &&
        body.content !== undefined &&
        typeof body.content !== "string"
    ) {
        return "Note content must be a string";
    }

    return null;
}

// GET all items
// Supports filtering by type
router.get("/", (req, res) => {
    const type = req.query.type;

    if (type) {
        const filteredItems = items.filter(
            item => item.type === type
        );

        return res.json(filteredItems);
    }

    res.json(items);
});

// GET item by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    res.json(item);
});

// POST - Create new item
router.post("/", (req, res) => {
    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    const newItem = {
        id: Math.max(...items.map(item => item.id), 0) + 1,
        title: req.body.title.trim(),
        type: req.body.type,
        content: req.body.content || ""
    };

    items.push(newItem);

    res.status(201).json(newItem);
});

// PUT - Update item
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    item.title = req.body.title.trim();
    item.type = req.body.type;
    item.content = req.body.content || "";

    res.json(item);
});

// DELETE - Remove item
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    const deletedItem = items.splice(index, 1)[0];

    res.json({
        message: "Item deleted successfully",
        item: deletedItem
    });
});

module.exports = router;
