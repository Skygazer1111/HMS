const { Department } = require('../models');
const asyncHandler = require('../middleware/asyncHandler');

// GET /departments
const getDepartments = asyncHandler(async (_req, res) => {
  const departments = await Department.find();
  res.json(departments);
});

// POST /departments
const createDepartment = asyncHandler(async (req, res) => {
  const { name, floor, head } = req.body;
  if (!name || floor === undefined || !head) {
    res.status(400);
    throw new Error('Missing required fields');
  }

  const department = await Department.create({ name, floor, head });
  res.status(201).json(department);
});

module.exports = {
  getDepartments,
  createDepartment,
};
