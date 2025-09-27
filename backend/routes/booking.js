const express = require('express');
const router = express.Router();
const { createBooking, getPatientBookings, getDoctorBookings, updateBookingStatus } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('patient'), createBooking);
router.get('/me', protect, authorize('patient'), getPatientBookings);
router.get('/doctor', protect, authorize('doctor'), getDoctorBookings);
router.post('/status', protect, authorize('doctor'), updateBookingStatus);

module.exports = router;
