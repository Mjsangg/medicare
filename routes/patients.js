// routes/patients.js
const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

// Middleware to check if user is logged in
function requireLogin(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Please login first' });
  }
}

// Register a new patient
router.post('/register', requireLogin, async (req, res) => {
  const { name, age, gender, phone, address, disease, doctor, ward } = req.body;

  if (!name || !age || !gender || !phone || !address || !disease || !doctor || !ward) {
    return res.json({ success: false, message: 'All fields are required' });
  }

  try {
    const newPatient = new Patient({ name, age, gender, phone, address, disease, doctor, ward });
    await newPatient.save();
    return res.json({ success: true, message: 'Patient registered successfully', patient: newPatient });
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

// Get all patients
router.get('/all', requireLogin, async (req, res) => {
  try {
    const patients = await Patient.find().sort({ admitDate: -1 });
    return res.json({ success: true, patients });
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

// Discharge a patient
router.post('/discharge/:id', requireLogin, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.json({ success: false, message: 'Patient not found' });
    }

    if (patient.status === 'Discharged') {
      return res.json({ success: false, message: 'Patient already discharged' });
    }

    patient.status = 'Discharged';
    patient.dischargeDate = new Date();
    await patient.save();

    return res.json({ success: true, message: 'Patient discharged successfully' });
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

// Get admitted patients only
router.get('/admitted', requireLogin, async (req, res) => {
  try {
    const patients = await Patient.find({ status: 'Admitted' }).sort({ admitDate: -1 });
    return res.json({ success: true, patients });
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

module.exports = router;