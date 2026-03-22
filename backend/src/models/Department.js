const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    floor: { type: Number, required: true },
    head: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

DepartmentSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Department', DepartmentSchema);
