const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

const connectDB = async () => {
    try {
        await client.connect();
        console.log("Mongo DB Connection Success");
    } catch (err) {
        console.log("Error while connecting db", err);
    }
};

module.exports = { connectDB, client };