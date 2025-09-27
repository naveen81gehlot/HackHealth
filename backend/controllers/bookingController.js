const Booking = require('../models/Booking');
const Doctor = require('../models/Doctor');

exports.createBooking = async (req,res) => {
  try {
    const {doctorId, symptoms, requestedSlot} = req.body;
    const booking = new Booking({
      patient: req.user._id,
      doctor: doctorId,
      symptoms,
      requestedSlot
    });
    await booking.save();
    res.json({booking});
  } catch(err) {
    console.error(err);
    res.status(500).json({msg:'Server error'});
  }
};

exports.getPatientBookings = async (req,res) => {
  try {
    const bookings = await Booking.find({patient: req.user._id}).populate('doctor').sort('-createdAt');
    res.json({bookings});
  } catch(err){ res.status(500).json({msg:'Server error'}); }
};

exports.getDoctorBookings = async (req,res) => {
  try {
    // req.user is User. find doctor's document
    const doctor = await Doctor.findOne({user: req.user._id});
    if (!doctor) return res.status(400).json({msg:'Doctor profile not found'});
    const bookings = await Booking.find({doctor: doctor._id}).populate('patient', 'name email').sort('-createdAt');
    res.json({bookings});
  } catch(err){ res.status(500).json({msg:'Server error'}); }
};

exports.updateBookingStatus = async (req,res) => {
  try {
    const {bookingId, status} = req.body; // status: accepted/rejected
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({msg:'Booking not found'});
    // ensure doctor owns this booking
    const doctor = await Doctor.findOne({user: req.user._id});
    if (!doctor || booking.doctor.toString() !== doctor._id.toString()) {
      return res.status(403).json({msg:'Not authorized'});
    }
    booking.status = status;
    await booking.save();
    res.json({booking});
  } catch(err){ res.status(500).json({msg:'Server error'}); }
};
