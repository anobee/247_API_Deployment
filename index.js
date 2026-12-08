require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databasePromise;

async function ensureDatabaseConnection(req, res, next) {
    try {
        if (!databasePromise) {
            databasePromise = connectDB().catch((error) => {
                databasePromise = null;
                throw error;
            });
        }
        await databasePromise;
        next();
    } catch (error) {
        next(error);
    }
}

// Root Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Perpustakaan Komik REST API with JWT Authentication",
        status: "OK"
    });
});

// Support both /komik and /api/komik paths.
app.use("/api", ensureDatabaseConnection, apiRoutes);
app.use("/", ensureDatabaseConnection, apiRoutes);

// 404 Route Handler
app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Global error:", err);
    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    
    
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
