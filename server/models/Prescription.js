const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    doctorOrClinic: {
      type: String,
      required: [true, 'Doctor or clinic name is required'],
      trim: true,
    },
    prescriptionDate: {
      type: Date,
      required: [true, 'Prescription date is required'],
    },
    notes: {
      type: String,
    },
    relatedMedicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine',
    },
    imagePath: {
      type: String,
    },
    ocrText: {
      type: String,
    },
    ocrVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Prescription', prescriptionSchema);
