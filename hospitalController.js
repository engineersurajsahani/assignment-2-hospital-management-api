const Hospital = require('../models/Hospital');

// @route   GET /hospitals
// @desc    Get list of all hospitals from MongoDB
exports.getAllHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    return res.status(200).json({ success: true, count: hospitals.length, data: hospitals });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @route   GET /hospitals/available
// @desc    Show hospitals that currently have available beds
// NOTE: This route must be registered BEFORE /hospitals/:id in routes,
// otherwise Express will treat "available" as an :id value.
exports.getAvailableHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find({ availableBeds: { $gt: 0 } });
    return res.status(200).json({ success: true, count: hospitals.length, data: hospitals });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @route   GET /hospitals/:id
// @desc    Get hospital by ID
exports.getHospitalById = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    return res.status(200).json({ success: true, data: hospital });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @route   POST /hospitals
// @desc    Add a new hospital and save to MongoDB
exports.createHospital = async (req, res) => {
  try {
    const { name, city, totalBeds, availableBeds } = req.body;

    if (!name || !city || totalBeds === undefined || availableBeds === undefined) {
      return res.status(400).json({
        success: false,
        message: 'name, city, totalBeds and availableBeds are all required',
      });
    }

    if (availableBeds > totalBeds) {
      return res.status(400).json({
        success: false,
        message: 'availableBeds cannot exceed totalBeds',
      });
    }

    const hospital = await Hospital.create({ name, city, totalBeds, availableBeds });
    return res.status(201).json({ success: true, message: 'Hospital created', data: hospital });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @route   PUT /hospitals/:id
// @desc    Update hospital details in MongoDB
exports.updateHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }

    return res.status(200).json({ success: true, message: 'Hospital updated', data: hospital });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @route   DELETE /hospitals/:id
// @desc    Delete hospital by ID from MongoDB
exports.deleteHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndDelete(req.params.id);
    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    return res.status(200).json({ success: true, message: 'Hospital deleted' });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
