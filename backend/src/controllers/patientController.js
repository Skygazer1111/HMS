const { Patient, Doctor, Department } = require('../models');
const asyncHandler = require('../middleware/asyncHandler');

// GET /patients with optional search by name or disease
const getPatients = asyncHandler(async (req, res) => {
  const { q } = req.query;
  const filter = q
    ? {
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { disease: { $regex: q, $options: 'i' } },
        ],
      }
    : {};

  const patients = await Patient.find(filter)
    .populate('doctor', 'name specialization')
    .populate('department', 'name floor');

  res.json(patients);
});

// GET /patients/:id
const getPatientById = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id)
    .populate('doctor', 'name specialization')
    .populate('department', 'name floor');
  if (!patient) {
    res.status(404);
    throw new Error('Patient not found');
  }
  res.json(patient);
});

// POST /patients
const createPatient = asyncHandler(async (req, res) => {
  const { name, age, gender, disease, contact, admitted, doctor, department } = req.body;
  if (!name || !age || !gender || !disease || !contact || !doctor || !department) {
    res.status(400);
    throw new Error('Missing required fields');
  }

  // Ensure doctor and department exist
  const [doctorExists, departmentExists] = await Promise.all([
    Doctor.findById(doctor),
    Department.findById(department),
  ]);
  if (!doctorExists || !departmentExists) {
    res.status(400);
    throw new Error('Invalid doctor or department reference');
  }

  const patient = await Patient.create({
    name,
    age,
    gender,
    disease,
    contact,
    admitted: admitted ?? false,
    doctor,
    department,
  });

  const populated = await patient
    .populate('doctor', 'name specialization')
    .populate('department', 'name floor');
  res.status(201).json(populated);
});

// DELETE /patients (delete all)
const deleteAllPatients = asyncHandler(async (req, res) => {
  await Patient.deleteMany({});
  res.json({ message: 'All patients deleted' });
});

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  deleteAllPatients,
};
