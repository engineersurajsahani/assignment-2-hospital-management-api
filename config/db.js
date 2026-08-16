const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://chavdadhruv29308_db_user:xTbHkpwPwCIeMxGn@hospitalcluster.kyizwos.mongodb.net/?appName=HospitalClusterb")
    .then(() => console.log("Connected to Atlas DB"))
    .catch(err => console.log(err));

const db = mongoose.connection;

db.on("disconnected", () => {
    console.log("Disconnected from DB");
});

db.on("error", (err) => {
    console.log("Error:", err);
});

module.exports = db;