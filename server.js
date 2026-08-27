const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const hospitalRoutes = require("./routes/hospitalRoutes");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Hospital Management API"
    });
});

app.use("/hospitals", hospitalRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});