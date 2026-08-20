const mongoose = require('mongoose');

const connect = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/hospitalDB', { serverSelectionTimeoutMS: 1500 });
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.log("Local MongoDB not detected. Starting In-Memory MongoDB...");
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            await mongoose.connect(mongoServer.getUri());
            console.log("MongoDB connected successfully");
        } catch (memErr) {
            console.log("MongoDB connection error: ", memErr);
        }
    }
};

connect();

const db = mongoose.connection;
module.exports = db;
