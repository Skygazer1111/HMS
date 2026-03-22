const { Appointment, Patient, Doctor } = require('../models');
const asyncHandler = require('../middleware/asyncHandler');

// GET /appointments (populate patient and doctor)
const getAppointments = asyncHandler(async (_req, res) => {
  const appointments = await Appointment.find()
    .populate('patient', 'name disease')
    .populate('doctor', 'name specialization');
  res.json(appointments);
});

// POST /appointments
const createAppointment = asyncHandler(async (req, res) => {
  const { patient, doctor, date, time, status } = req.body;
  if (!patient || !doctor || !date || !time) {
    res.status(400);
    throw new Error('Missing required fields');
  }

  const [patientExists, doctorExists] = await Promise.all([
    Patient.findById(patient),
    Doctor.findById(doctor),
  ]);
  if (!patientExists || !doctorExists) {
    res.status(400);
    throw new Error('Invalid patient or doctor reference');
  }

  const appointment = await Appointment.create({ patient, doctor, date, time, status });
  const populated = await appointment
    .populate('patient', 'name disease')
    .populate('doctor', 'name specialization');
  res.status(201).json(populated);
});

module.exports = {
  getAppointments,
  createAppointment,
};
