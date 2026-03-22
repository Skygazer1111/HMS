/* Seed script for hospitalDB */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const { Patient, Doctor, Department, Appointment, Bill } = require('../src/models');

const departmentsData = [
  { name: 'Cardiology', floor: 3, head: 'Dr. Alice Shaw' },
  { name: 'Neurology', floor: 4, head: 'Dr. Brian Stone' },
  { name: 'Pediatrics', floor: 2, head: 'Dr. Claire Young' },
];

const doctorsData = [
  { name: 'Dr. Ethan Cole', specialization: 'Cardiologist', experience: 12, department: 'Cardiology', available: true },
  { name: 'Dr. Fiona Diaz', specialization: 'Neurologist', experience: 10, department: 'Neurology', available: true },
  { name: 'Dr. George Hill', specialization: 'Pediatrician', experience: 8, department: 'Pediatrics', available: false },
  { name: 'Dr. Hannah Iyer', specialization: 'Cardiologist', experience: 15, department: 'Cardiology', available: true },
  { name: 'Dr. Ian Kim', specialization: 'Neurologist', experience: 9, department: 'Neurology', available: true },
];

const patientBaseData = [
  { name: 'Liam Walker', age: 34, gender: 'Male', disease: 'Hypertension', contact: '555-1010', admitted: true },
  { name: 'Olivia Green', age: 28, gender: 'Female', disease: 'Migraine', contact: '555-2020', admitted: false },
  { name: 'Noah Baker', age: 45, gender: 'Male', disease: 'Arrhythmia', contact: '555-3030', admitted: true },
  { name: 'Emma Carter', age: 31, gender: 'Female', disease: 'Asthma', contact: '555-4040', admitted: false },
  { name: 'Ava Turner', age: 6, gender: 'Female', disease: 'Flu', contact: '555-5050', admitted: false },
  { name: 'Sophia Reed', age: 52, gender: 'Female', disease: 'Diabetes', contact: '555-6060', admitted: true },
  { name: 'Jackson King', age: 39, gender: 'Male', disease: 'Back Pain', contact: '555-7070', admitted: false },
  { name: 'Isabella Price', age: 25, gender: 'Female', disease: 'Anxiety', contact: '555-8080', admitted: false },
  { name: 'Mason Adams', age: 58, gender: 'Male', disease: 'Coronary Artery Disease', contact: '555-9090', admitted: true },
  { name: 'Mia Brooks', age: 47, gender: 'Female', disease: 'Stroke Recovery', contact: '555-1111', admitted: true },
  { name: 'Lucas Foster', age: 63, gender: 'Male', disease: 'COPD', contact: '555-1212', admitted: true },
  { name: 'Charlotte Ward', age: 36, gender: 'Female', disease: 'Epilepsy', contact: '555-1313', admitted: false },
  { name: 'Amelia Scott', age: 22, gender: 'Female', disease: 'Allergy', contact: '555-1414', admitted: false },
  { name: 'Harper Bell', age: 4, gender: 'Female', disease: 'Ear Infection', contact: '555-1515', admitted: false },
  { name: 'Evelyn Cook', age: 55, gender: 'Female', disease: 'Parkinsons', contact: '555-1616', admitted: true },
  { name: 'Elijah Murphy', age: 42, gender: 'Male', disease: 'Hypertension', contact: '555-1717', admitted: false },
  { name: 'James Rivera', age: 33, gender: 'Male', disease: 'Concussion', contact: '555-1818', admitted: false },
  { name: 'Benjamin Perry', age: 29, gender: 'Male', disease: 'Depression', contact: '555-1919', admitted: false },
  { name: 'Luna Jenkins', age: 7, gender: 'Female', disease: 'Tonsillitis', contact: '555-2121', admitted: false },
  { name: 'Henry Collins', age: 61, gender: 'Male', disease: 'Heart Failure', contact: '555-2222', admitted: true },
];

const appointmentTimes = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];
const appointmentStatuses = ['scheduled', 'completed', 'cancelled'];
const billStatuses = ['unpaid', 'paid', 'pending'];
const billModes = ['cash', 'card', 'online'];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

async function seed() {
  await connectDB();

  await Promise.all([
    Patient.deleteMany({}),
    Doctor.deleteMany({}),
    Department.deleteMany({}),
    Appointment.deleteMany({}),
    Bill.deleteMany({}),
  ]);

  const departments = await Department.insertMany(departmentsData);
  const departmentMap = Object.fromEntries(departments.map((d) => [d.name, d._id]));

  const doctorsPrepared = doctorsData.map((doc) => ({
    ...doc,
    department: departmentMap[doc.department],
  }));
  const doctors = await Doctor.insertMany(doctorsPrepared);

  const patientsPrepared = patientBaseData.map((p) => {
    const doctor = pickRandom(doctors);
    const department = doctor.department;
    return { ...p, doctor: doctor._id, department };
  });
  const patients = await Patient.insertMany(patientsPrepared);

  const appointmentsData = Array.from({ length: 10 }).map((_, idx) => {
    const patient = pickRandom(patients);
    const doctor = pickRandom(doctors);
    const date = new Date();
    date.setDate(date.getDate() + (idx - 3));
    return {
      patient: patient._id,
      doctor: doctor._id,
      date,
      time: pickRandom(appointmentTimes),
      status: pickRandom(appointmentStatuses),
    };
  });
  await Appointment.insertMany(appointmentsData);

  const billsData = Array.from({ length: 10 }).map(() => {
    const patient = pickRandom(patients);
    const amount = Math.floor(200 + Math.random() * 1800);
    return {
      patient: patient._id,
      amount,
      paymentStatus: pickRandom(billStatuses),
      mode: pickRandom(billModes),
    };
  });
  await Bill.insertMany(billsData);

  console.log('Seed completed:', {
    departments: departments.length,
    doctors: doctors.length,
    patients: patients.length,
    appointments: appointmentsData.length,
    bills: billsData.length,
  });

  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  mongoose.connection.close().finally(() => process.exit(1));
});
