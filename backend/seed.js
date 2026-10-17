const mongoose = require("mongoose");
require("dotenv").config();

const Train = require("./models/Train");
const trains = require("./data/trains");

const seedDatabase = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        await Train.deleteMany();

        await Train.insertMany(trains);

        console.log("Trains inserted successfully");

        await mongoose.connection.close();

    } catch (error) {

        console.error("Error:", error.message);

    }

};

seedDatabase();