const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    position: {
        type: [Number],
        required: true
    }
});

const trainSchema = new mongoose.Schema({

    trainNo: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    from: {
        type: String,
        required: true
    },

    to: {
        type: String,
        required: true
    },

    departure: String,

    arrival: String,

    duration: String,

    status: String,

    runs: String,

    stations: [stationSchema]

});

module.exports = mongoose.model("Train", trainSchema);