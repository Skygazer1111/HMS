const { Bill, Patient } = require('../models');
const asyncHandler = require('../middleware/asyncHandler');

// GET /bills
const getBills = asyncHandler(async (_req, res) => {
  const bills = await Bill.find().populate('patient', 'name disease');
  res.json(bills);
});

// POST /bills
const createBill = asyncHandler(async (req, res) => {
  const { patient, amount, paymentStatus, mode } = req.body;
  if (!patient || amount === undefined) {
    res.status(400);
    throw new Error('Missing required fields');
  }

  const patientExists = await Patient.findById(patient);
  if (!patientExists) {
    res.status(400);
    throw new Error('Invalid patient reference');
  }

  const bill = await Bill.create({ patient, amount, paymentStatus, mode });
  const populated = await bill.populate('patient', 'name disease');
  res.status(201).json(populated);
});

module.exports = {
  getBills,
  createBill,
};
