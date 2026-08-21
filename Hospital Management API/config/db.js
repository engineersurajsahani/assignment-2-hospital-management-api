const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1/hospitalManagement', {
            serverSelectionTimeoutMS: 5000
        });
        console.log("MongoDB connection function completed.");
    } catch (err) {
        console.log("Error inside connectDB", err);
    }
};

const db = mongoose.connection;
db.on("connected", () => {
    console.log("Connected to MongoDB");
});
db.on("disconnected", () => {
    console.log("Disconnected from MongoDB");
});
db.on("error", (err) => {
    console.log("Error connecting to MongoDB", err);
});

module.exports = connectDB;