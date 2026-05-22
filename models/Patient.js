// models/Patient.js
const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  disease: {
    type: String,
    required: true
  },
  doctor: {
    type: String,
    required: true
  },
  ward: {
    type: String,
    required: true
  },
  admitDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: 'Admitted',
    enum: ['Admitted', 'Discharged']
  },
  dischargeDate: {
    type: Date,
    default: null
  }
});

module.exports = mongoose.model('Patient', patientSchema);