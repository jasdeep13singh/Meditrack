const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
<<<<<<< HEAD
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    medicineName: {
      type: String,
      required: [true, 'Medicine name is required'],
      trim: true,
    },
    genericName: {
      type: String,
      trim: true,
    },
    strength: {
      type: String,
      trim: true,
    },
    form: {
      type: String,
      enum: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Drops', 'Cream', 'Inhaler', 'Other'],
      default: 'Tablet',
    },
    notes: {
      type: String,
    },
=======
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
>>>>>>> de99d30acfb339ca95d31e900d042848d147a8fc
  },
  { timestamps: true }
);

<<<<<<< HEAD
module.exports = mongoose.model('Medicine', medicineSchema);
=======
module.exports = mongoose.model('Medicine', medicineSchema);
>>>>>>> de99d30acfb339ca95d31e900d042848d147a8fc
