const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Train = require("./models/Train");
const PNR = require("./models/PNR");

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB connection

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {

        console.log("MongoDB connected");

    })
    .catch((error) => {

        console.error(
            "MongoDB connection error:",
            error.message
        );

    });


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

        console.error(
            "PNR search error:",
            error.message
        );

        res.status(500).json({
            message: "Failed to fetch PNR"
        });

    }

});


// Start server

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});