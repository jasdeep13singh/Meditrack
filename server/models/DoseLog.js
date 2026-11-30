const mongoose = require('mongoose');

const doseLogSchema = new mongoose.Schema(
  {
<<<<<<< HEAD
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    scheduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Schedule',
      required: [true, 'Schedule ID is required'],
    },
    medicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine',
      required: [true, 'Medicine ID is required'],
    },
    scheduledDate: {
      type: Date,
      required: [true, 'Scheduled date is required'],
    },
    scheduledTime: {
      type: String,
      required: [true, 'Scheduled time is required'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Taken', 'Skipped'],
      default: 'Pending',
    },
    takenAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DoseLog', doseLogSchema);
=======
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
    scheduledFor: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'taken', 'skipped'], default: 'pending' },
    loggedAt: { type: Date },
    reminderSentAt: { type: Date },
  },
  { timestamps: true }
);
doseLogSchema.index({ user: 1, scheduledFor: 1 });

module.exports = mongoose.model('DoseLog', doseLogSchema);
>>>>>>> de99d30acfb339ca95d31e900d042848d147a8fc
