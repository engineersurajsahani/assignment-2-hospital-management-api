const express = require("express");

const {
    getHospitals,
    getHospitalById,
    createHospital,
    updateHospital,
    deleteHospital,
    getAvailableHospitals
} = require("../controllers/hospitalController");

const router = express.Router();

// GET /hospitals
router.get("/", getHospitals);

// GET /hospitals/available
router.get("/available", getAvailableHospitals);

// GET /hospitals/:id
router.get("/:id", getHospitalById);

// POST /hospitals
router.post("/", createHospital);

// PUT /hospitals/:id
router.put("/:id", updateHospital);

// DELETE /hospitals/:id
router.delete("/:id", deleteHospital);

module.exports = router;