const express = require('express');
const router = express.Router();
const { getDoctorProfile, updateDoctorProfile } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/me', protect, authorize('doctor'), getDoctorProfile);
router.post('/me', protect, authorize('doctor'), updateDoctorProfile);

module.exports = router;
