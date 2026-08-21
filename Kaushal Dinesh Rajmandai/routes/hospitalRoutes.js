const express = require('express');
const router = express.Router();
const hospitalController = require('../controllers/hospitalController');
const ensureAuthenticated = require('../middleware/auth');

router.get('/available', hospitalController.getAvailable);
router.get('/', hospitalController.getAll);
router.get('/:id', hospitalController.getById);

router.post('/', ensureAuthenticated, hospitalController.create);
router.put('/:id', ensureAuthenticated, hospitalController.update);
router.delete('/:id', ensureAuthenticated, hospitalController.remove);

module.exports = router;
