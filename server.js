const express = require("express");
const cors = require("cors");
const db = require("./Backend/config/db");

const authRouter = require("./Backend/routes/authRoutes");
const hospitalRouter = require("./Backend/routes/hospitalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Welcome
app.get("/", (req, res) => {
  res.send("Welcome to Hospital API");
});

// Authentication APIs
app.use("/", authRouter);

// Hospital APIs
app.use("/hospitals", hospitalRouter);

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
