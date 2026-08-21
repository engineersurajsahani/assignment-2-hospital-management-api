const express = require("express");
const Hospital = require("../models/Hospital")

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        res.status(200).json(hospitals);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
})

router.get("/available", async (req, res) => {
    try {
        const hospitals = await Hospital.find({
            availableBeds: { $gt: 0 }
        });

        res.status(200).json(hospitals);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


router.get("/:id", async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json(hospital);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, city, totalBeds, availableBeds } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Name is required" });
        }
        if (!city) {
            return res.status(400).json({ message: "City is required" });
        }
        if (totalBeds == undefined || availableBeds == undefined) {
            return res.status(400).json({ message: "Total beds and Available beds is required" });
        }
        const hospital = await Hospital.create({
            name,
            city,
            totalBeds,
            availableBeds
        });
        res.status(201).json({ message: "Hospital created successfully" });
    }
    catch (err) {
        console.log(err)
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { name, city, totalBeds, availableBeds } = req.body;

        const hospital = await Hospital.findByIdAndUpdate(
            req.params.id,
            {
                name,
                city,
                totalBeds,
                availableBeds
            },
            { new: true, runValidators: true }
        );

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json(hospital);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndDelete(req.params.id);

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json({
            message: "Hospital deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


module.exports = router
