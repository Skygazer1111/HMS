const express = require('express');
const { getDepartments, createDepartment } = require('../../controllers/departmentController');

const router = express.Router();

router.route('/').get(getDepartments).post(createDepartment);

module.exports = router;
