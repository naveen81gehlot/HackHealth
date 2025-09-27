const Doctor = require('../models/Doctor');
const User = require('../models/User');

exports.getDoctorProfile = async (req,res) => {
  try {
    const doc = await Doctor.findOne({user: req.user._id}).populate('user','name email');
    res.json({doctor: doc});
  } catch(err){ res.status(500).json({msg:'Server error'}); }
};

exports.updateDoctorProfile = async (req,res) => {
  try {
    const {specialization, experienceYears, clinicName, availability} = req.body;
    let doc = await Doctor.findOne({user: req.user._id});
    if (!doc) {
      doc = new Doctor({user:req.user._id, specialization, experienceYears, clinicName, availability});
      await doc.save();
      return res.json({doctor:doc});
    }
    doc.specialization = specialization || doc.specialization;
    doc.experienceYears = experienceYears || doc.experienceYears;
    doc.clinicName = clinicName || doc.clinicName;
    if (availability) doc.availability = availability;
    await doc.save();
    res.json({doctor: doc});
  } catch(err){ res.status(500).json({msg:'Server error'}); }
};
