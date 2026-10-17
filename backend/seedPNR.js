const mongoose = require("mongoose");
require("dotenv").config();

const PNR = require("./models/PNR");

const pnrData = [

    {
        pnr: "1234567890",

        trainNo: "22223",

        trainName: "Vande Bharat Express",

        from: "Mumbai CSMT",

        to: "Pune Junction",

        journeyDate: "2026-08-25",

        chartStatus: "Prepared",

        passengers: [

            {
                name: "Tejasvini",
                age: 24,
                gender: "Female",
                status: "CNF",
                seat: "C1-45"
            },

            {
                name: "Rahul",
                age: 25,
                gender: "Male",
                status: "CNF",
                seat: "C1-46"
            }

        ]

    },


    {
        pnr: "9876543210",

        trainNo: "12123",

        trainName: "Deccan Queen",

        from: "Mumbai CSMT",

        to: "Pune Junction",

        journeyDate: "2026-08-26",

        chartStatus: "Not Prepared",

        passengers: [

            {
                name: "Amit",
                age: 28,
                gender: "Male",
                status: "RAC",
                seat: "RAC-12"
            },

            {
                name: "Sneha",
                age: 26,
                gender: "Female",
                status: "WL 3",
                seat: "-"
            }

        ]

    },


    {
        pnr: "5555555555",

        trainNo: "12009",

        trainName: "Shatabdi Express",

        from: "Mumbai Central",

        to: "Ahmedabad",

        journeyDate: "2026-08-27",

        chartStatus: "Prepared",

        passengers: [

            {
                name: "Priya",
                age: 30,
                gender: "Female",
                status: "CNF",
                seat: "D2-18"
            }

        ]

    }

];


const seedDatabase = async () => {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("MongoDB connected");


        // Remove old PNR data

        await PNR.deleteMany();

        console.log("Old PNR data removed");


        // Insert new PNR data

        await PNR.insertMany(pnrData);

        console.log("PNR data inserted successfully");


        await mongoose.connection.close();

        console.log("MongoDB connection closed");

    } catch (error) {

        console.error(
            "Error:",
            error.message
        );

        process.exit(1);

    }

};


seedDatabase();