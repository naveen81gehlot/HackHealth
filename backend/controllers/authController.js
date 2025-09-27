const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

const signToken = (user) => {
  return jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
};

exports.register = async (req,res) => {
  try {
    const {name,email,password,role,age,gender, specialization, experienceYears, clinicName} = req.body;
    let user = await User.findOne({email});
    if (user) return res.status(400).json({msg:'User already exists'});

    const hashed = await bcrypt.hash(password, 10);
    user = new User({name,email,password:hashed,role,age,gender});
    await user.save();

    // If registering as doctor, create Doctor document
    if (role === 'doctor') {
      const doctor = new Doctor({
        user: user._id,
        specialization: specialization || 'General',
        experienceYears: experienceYears || 0,
        clinicName: clinicName || ''
      });
      await doctor.save();
    }

    const token = signToken(user);
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch (err) {
    console.error(err);
    res.status(500).json({msg:'Server error'});
  }
};

exports.login = async (req,res) => {
  try {
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if (!user) return res.status(400).json({msg:'Invalid credentials'});
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({msg:'Invalid credentials'});
    const token = signToken(user);
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch (err) {
    console.error(err);
    res.status(500).json({msg:'Server error'});
  }
};
