const Hospital = require('../models/hospital');

const getAllHospitals = async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        return res.status(200).json(hospitals);
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch hospitals',
            error: error.message
        });
    }
};

const getAvailableHospitals = async (req, res) => {
    try {
        const hospitals = await Hospital.find({ availableBeds: { $gt: 0 } });
        return res.status(200).json(hospitals);
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch available hospitals',
            error: error.message
        });
    }
};

const getHospitalById = async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);
        if (!hospital) {
            return res.status(404).json({
                message: 'Hospital not found'
            });
        }
        return res.status(200).json(hospital);
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch hospital',
            error: error.message
        });
    }
};

const createHospital = async (req, res) => {
    try {
        const {
            name,
            city,
            totalBeds,
            availableBeds
        } = req.body;

        const hospital = new Hospital({
            name,
            city,
            totalBeds,
            availableBeds
        });

        await hospital.save();

        return res.status(201).json({
            message: 'Hospital created successfully',
            hospital
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create hospital',
            error: error.message
        });
    }
};

const updateHospital = async (req, res) => {
    try {
        const updatedHospital = await Hospital.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedHospital) {
            return res.status(404).json({
                message: 'Hospital not found'
            });
        }

        return res.status(200).json({
            message: 'Hospital updated successfully',
            hospital: updatedHospital
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update hospital',
            error: error.message
        });
    }
};

const deleteHospital = async (req, res) => {
    try {
        const deletedHospital = await Hospital.findByIdAndDelete(
            req.params.id
        );

        if (!deletedHospital) {
            return res.status(404).json({
                message: 'Hospital not found'
            });
        }

        return res.status(200).json({
            message: 'Hospital deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to delete hospital',
            error: error.message
        });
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
