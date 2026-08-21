const express = require('express');
const router = express.Router();
const ensureAuthenticated = require('../middleware/auth');
const {
  getAllHospitals,
  getAvailableHospitals,
  getHospitalById,
  createHospital,
  updateHospital,
  deleteHospital,
} = require('../controllers/hospitalController');

// IMPORTANT: /available must come before /:id so Express doesn't
// mistake "available" for an :id parameter.
router.get('/available', getAvailableHospitals);

router.get('/', getAllHospitals);
router.get('/:id', getHospitalById);

// These write operations require a logged-in user
router.post('/', ensureAuthenticated, createHospital);
router.put('/:id', ensureAuthenticated, updateHospital);
router.delete('/:id', ensureAuthenticated, deleteHospital);

module.exports = router;
