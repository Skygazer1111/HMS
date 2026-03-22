const { Doctor, Department } = require('../models');
const asyncHandler = require('../middleware/asyncHandler');

// GET /doctors
const getDoctors = asyncHandler(async (_req, res) => {
  const doctors = await Doctor.find().populate('department', 'name floor');
  res.json(doctors);
});

// POST /doctors
const createDoctor = asyncHandler(async (req, res) => {
  const { name, specialization, experience, department, available } = req.body;
  if (!name || !specialization || experience === undefined || !department) {
    res.status(400);
    throw new Error('Missing required fields');
  }

  const departmentExists = await Department.findById(department);
  if (!departmentExists) {
    res.status(400);
    throw new Error('Invalid department reference');
  }

  const doctor = await Doctor.create({
    name,
    specialization,
    experience,
    department,
    available: available ?? true,
  });

  const populated = await doctor.populate('department', 'name floor');
  res.status(201).json(populated);
});

module.exports = {
  getDoctors,
  createDoctor,
};
