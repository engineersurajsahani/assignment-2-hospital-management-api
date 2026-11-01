const express = require("express");
const router = express.Router();

const Hospital = require("../models/Hospital");

// GET all hospitals
router.get("/", (req, res) => {
  Hospital.find()
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send(err);
    });
});

// Available hospitals (must be before /:id)
router.get("/available", (req, res) => {
  Hospital.find({ availableBeds: { $gt: 0 } })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send(err);
    });
});

// GET hospital by ID
router.get("/:id", (req, res) => {
  Hospital.findById(req.params.id)
    .then((data) => {
      if (!data) {
        return res.status(404).send("Hospital not found");
      }

      res.send(data);
    })
    .catch((err) => {
      res.status(400).send("Invalid ID");
    });
});

// POST hospital
router.post("/", (req, res) => {
  const hospital = new Hospital(req.body);

  hospital
    .save()
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => {
      res.status(500).send(err);
    });
});

// PUT hospital
router.put("/:id", (req, res) => {
  Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((data) => {
      if (!data) {
        return res.status(404).send("Hospital not found");
      }

      res.send(data);
    })
    .catch((err) => {
      res.status(400).send("Invalid ID");
    });
});

// DELETE hospital
router.delete("/:id", (req, res) => {
  Hospital.findByIdAndDelete(req.params.id)
    .then((data) => {
      if (!data) {
        return res.status(404).send("Hospital not found");
      }

      res.send("Hospital deleted successfully");
    })
    .catch((err) => {
      res.status(400).send("Invalid ID");
    });
});

module.exports = router;
