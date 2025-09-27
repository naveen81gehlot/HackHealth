const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  specialization: {type:String, required:true},
  experienceYears: Number,
  clinicName: String,
  availability: [{
    day: String,
    slots: [String] // ["2025-09-27T09:00:00", ...] or simple "10:00-11:00"
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Doctor', DoctorSchema);
