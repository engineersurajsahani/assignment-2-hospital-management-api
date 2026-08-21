const express = require('express');
const hospitalController = require('../controllers/hospitalController');

const router = express.Router();

router.get('/', hospitalController.getAllHospitals);
// Must place /available before /:id so it doesn't match as an id
router.get('/available', hospitalController.getAvailableHospitals);
router.get('/:id', hospitalController.getHospitalById);
router.post('/', hospitalController.createHospital);
router.put('/:id', hospitalController.updateHospital);
router.delete('/:id', hospitalController.deleteHospital);

module.exports = router;