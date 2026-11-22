const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    prescription: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription' },
    name: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    times: {
      type: [String],
      validate: {
        validator: (v) => v.length > 0 && v.every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t)),
        message: 'times must be a list of HH:mm values',
      },
    },
    reminderEnabled: { type: Boolean, default: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);