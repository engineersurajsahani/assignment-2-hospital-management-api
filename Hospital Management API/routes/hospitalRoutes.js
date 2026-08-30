const express = require('express');
const router = express.Router();
const hospitalController = require('../controllers/hospitalController');

// Special route GET /hospitals/available MUST come before GET /hospitals/:id
router.get('/available', hospitalController.getAvailableHospitals);

router.get('/', hospitalController.getAllHospitals);
router.get('/:id', hospitalController.getHospitalById);
router.post('/', hospitalController.createHospital);
router.put('/:id', hospitalController.updateHospital);
router.delete('/:id', hospitalController.deleteHospital);

module.exports = router;
