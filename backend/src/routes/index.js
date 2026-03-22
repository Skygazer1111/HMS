const express = require('express');
const patientRoutes = require('./api/patients');
const doctorRoutes = require('./api/doctors');
const departmentRoutes = require('./api/departments');
const appointmentRoutes = require('./api/appointments');
const billRoutes = require('./api/bills');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'API root' });
});

router.use('/patients', patientRoutes);
router.use('/doctors', doctorRoutes);
router.use('/departments', departmentRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/bills', billRoutes);

module.exports = router;
