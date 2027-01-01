
const express = require("express");
const app = express();

const PORT = 3000;

// Import custom logger middleware
const logger = require("./middleware/logger");

// Import item routes
const itemRoutes = require("./routes/items");

// Middleware
app.use(logger);
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "CloudVault API is running"
    });
});

// Item routes
app.use("/api/items", itemRoutes);

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`CloudVault API running on port ${PORT}`);
});
