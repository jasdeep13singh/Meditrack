const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    imagePath: { type: String, required: true },
    doctorOrClinic: { type: String, trim: true },
    prescriptionDate: { type: Date },
    extractedText: { type: String },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Prescription', prescriptionSchema);