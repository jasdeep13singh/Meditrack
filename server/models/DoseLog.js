const mongoose = require('mongoose');

const doseLogSchema = new mongoose.Schema(
  {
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