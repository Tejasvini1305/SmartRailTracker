
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Train = require("./models/Train");
const PNR = require("./models/PNR");

const app = express();

// CORS configuration
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://smart-rail-tracker.vercel.app"
    ]
}));

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "SmartRailTracker backend is running"
    });
});

// Get all trains
app.get("/api/trains", async (req, res) => {
    try {
        const trains = await Train.find();
        res.json(trains);
    } catch (error) {
        console.error("Train fetch error:", error.message);
        res.status(500).json({
            message: "Failed to fetch trains"
        });
    }
});

// Get train by train number
app.get("/api/trains/:trainNo", async (req, res) => {
    try {
        const train = await Train.findOne({
            trainNo: req.params.trainNo
        });

        if (!train) {
            return res.status(404).json({
                message: "Train not found"
            });
        }

        res.json(train);
    } catch (error) {
        console.error("Train search error:", error.message);
        res.status(500).json({
            message: "Failed to fetch train"
        });
    }
});

// Get PNR status
app.get("/api/pnr/:pnr", async (req, res) => {
    try {
        const pnr = await PNR.findOne({
            pnr: req.params.pnr
        });

        if (!pnr) {
            return res.status(404).json({
                message: "PNR not found"
            });
        }

        res.json(pnr);
    } catch (error) {
        console.error("PNR search error:", error.message);
        res.status(500).json({
            message: "Failed to fetch PNR"
        });
    }
});

// Start server after MongoDB connects
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
