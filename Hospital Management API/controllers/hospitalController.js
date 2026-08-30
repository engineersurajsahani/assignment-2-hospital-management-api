const Hospital = require('../models/Hospital');

// GET /hospitals
const getAllHospitals = async (req, res, next) => {
  try {
    const hospitals = await Hospital.find();
    res.status(200).json(hospitals);
  } catch (error) {
    next(error);
  }
};

// GET /hospitals/available
const getAvailableHospitals = async (req, res, next) => {
  try {
    const hospitals = await Hospital.find({ availableBeds: { $gt: 0 } });
    res.status(200).json(hospitals);
  } catch (error) {
    next(error);
  }
};

// GET /hospitals/:id
const getHospitalById = async (req, res, next) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    res.status(200).json(hospital);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    next(error);
  }
};

// POST /hospitals
const createHospital = async (req, res, next) => {
  try {
    const { name, city, totalBeds, availableBeds } = req.body;

    if (!name || !city || totalBeds === undefined || availableBeds === undefined) {
      return res.status(400).json({ error: 'Fields name, city, totalBeds, and availableBeds are required' });
    }

    if (totalBeds < 0 || availableBeds < 0) {
      return res.status(400).json({ error: 'Total beds and available beds must be non-negative numbers' });
    }

    if (Number(availableBeds) > Number(totalBeds)) {
      return res.status(400).json({ error: 'Available beds cannot exceed total beds' });
    }

    const hospital = await Hospital.create({
      name: name.trim(),
      city: city.trim(),
      totalBeds: Number(totalBeds),
      availableBeds: Number(availableBeds)
    });

    res.status(201).json(hospital);
  } catch (error) {
    next(error);
  }
};

// PUT /hospitals/:id
const updateHospital = async (req, res, next) => {
  try {
    const { name, city, totalBeds, availableBeds } = req.body;
    const updateData = {};

    if (name) updateData.name = name.trim();
    if (city) updateData.city = city.trim();
    if (totalBeds !== undefined) updateData.totalBeds = Number(totalBeds);
    if (availableBeds !== undefined) updateData.availableBeds = Number(availableBeds);

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'At least one field is required to update' });
    }

    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }

    res.status(200).json(hospital);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    next(error);
  }
};

// DELETE /hospitals/:id
const deleteHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findByIdAndDelete(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    res.status(200).json({ message: 'Hospital deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    next(error);
  }
};

module.exports = {
  getAllHospitals,
  getAvailableHospitals,
  getHospitalById,
  createHospital,
  updateHospital,
  deleteHospital
};
