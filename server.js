
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Campus Lost and Found Portal");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        message: "Backend is working successfully",
        status: "Success"
    });
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
            console.log("Home: http://localhost:5000/");
            console.log("Health: http://localhost:5000/api/health");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
