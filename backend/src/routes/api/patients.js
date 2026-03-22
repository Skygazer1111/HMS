const express = require('express');
const {
  getPatients,
  getPatientById,
  createPatient,
  deleteAllPatients,
} = require('../../controllers/patientController');

const router = express.Router();

router.route('/').get(getPatients).post(createPatient).delete(deleteAllPatients);
router.route('/:id').get(getPatientById);

module.exports = router;
