const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    seat: {
        type: String,
        default: "-"
    }
});

const pnrSchema = new mongoose.Schema({

    pnr: {
        type: String,
        required: true,
        unique: true
    },

    trainNo: {
        type: String,
        required: true
    },

    trainName: {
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

    journeyDate: {
        type: String,
        required: true
    },

    chartStatus: {
        type: String,
        required: true
    },

    passengers: [passengerSchema]

});

module.exports = mongoose.model("PNR", pnrSchema);