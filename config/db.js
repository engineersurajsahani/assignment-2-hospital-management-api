const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI || "mongodb://localhost:27017/hospital_management";

if (!process.env.MONGO_URI && !process.env.MONGODB_URI) {
    console.warn("⚠️ WARNING: MONGO_URI environment variable is not set. If deploying to cloud (Render), add MONGO_URI in Render Environment Variables.");
}

mongoose.connect(mongoURI);

const db=mongoose.connection;

db.on("connected",()=>{
    console.log("MongoDb connected Successfully");
});

db.on("disconnected",()=>{
    console.log("Mongodb disconnected");
});
db.on("error",(error)=>{
    console.log("MongoDB connection error:",error)
});
module.exports=db;