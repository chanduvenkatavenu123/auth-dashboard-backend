const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo DB Connection Success");
    } catch (err) {
        console.log("Error while connecting db", err);
    }
};

module.exports = { connectDB };