const mongoose = require('mongoose');

const BillSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    amount: { type: Number, required: true, min: 0 },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'pending'],
      default: 'unpaid',
    },
    mode: {
      type: String,
      enum: ['cash', 'card', 'online'],
      default: 'cash',
    },
  },
  { timestamps: true }
);

BillSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    ret.id = ret._id;
    delete ret._id;
  },
});

module.exports = mongoose.model('Bill', BillSchema);
