const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
  {
<<<<<<< HEAD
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
=======
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    imagePath: { type: String, required: true },
    doctorOrClinic: { type: String, trim: true },
    prescriptionDate: { type: Date },
    extractedText: { type: String },
    verified: { type: Boolean, default: false },
>>>>>>> de99d30acfb339ca95d31e900d042848d147a8fc
  },
  { timestamps: true }
);

<<<<<<< HEAD
module.exports = mongoose.model('Prescription', prescriptionSchema);
=======
module.exports = mongoose.model('Prescription', prescriptionSchema);
>>>>>>> de99d30acfb339ca95d31e900d042848d147a8fc
