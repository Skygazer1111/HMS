const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

DoctorSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Doctor', DoctorSchema);
