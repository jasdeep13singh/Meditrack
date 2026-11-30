const Prescription = require('../models/Prescription');

exports.getPrescriptions = async (req, res, next) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.user.id })
      .populate('relatedMedicineId', 'medicineName strength form')
      .sort({ prescriptionDate: -1, createdAt: -1 });
    res.json({ success: true, data: prescriptions });
  } catch (err) {
    next(err);
  }
};

exports.createPrescription = async (req, res, next) => {
  try {
    const { doctorOrClinic, prescriptionDate, notes, relatedMedicineId, ocrText, ocrVerified } = req.body;

    if (!doctorOrClinic || !doctorOrClinic.trim()) {
      return res.status(400).json({ success: false, message: 'Doctor or clinic name is required' });
    }
    if (!prescriptionDate || isNaN(Date.parse(prescriptionDate))) {
      return res.status(400).json({ success: false, message: 'Please enter a valid date.' });
    }

    const parsedOcrVerified = ocrVerified === true || ocrVerified === 'true';
    if (ocrText && ocrText.trim() && !parsedOcrVerified) {
      return res.status(400).json({
        success: false,
        message: 'You must verify the OCR text before saving the prescription',
      });
    }

    const imagePath = req.file ? `/uploads/prescriptions/${req.file.filename}` : undefined;

    const prescription = await Prescription.create({
      userId: req.user.id,
      doctorOrClinic: doctorOrClinic.trim(),
      prescriptionDate: new Date(prescriptionDate),
      notes: notes ? notes.trim() : '',
      relatedMedicineId: relatedMedicineId || undefined,
      imagePath,
      ocrText: ocrText ? ocrText.trim() : '',
      ocrVerified: parsedOcrVerified,
    });

    await prescription.populate('relatedMedicineId', 'medicineName strength form');
    res.status(201).json({ success: true, data: prescription });
  } catch (err) {
    next(err);
  }
};

exports.updatePrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findOne({ _id: req.params.id, userId: req.user.id });
    if (!prescription) {
      return res.status(404).json({ success: false, message: 'Prescription not found' });
    }

    const { doctorOrClinic, prescriptionDate, notes, relatedMedicineId, ocrText, ocrVerified } = req.body;

    if (doctorOrClinic !== undefined) prescription.doctorOrClinic = doctorOrClinic.trim();
    if (prescriptionDate !== undefined) {
      if (isNaN(Date.parse(prescriptionDate))) {
        return res.status(400).json({ success: false, message: 'Please enter a valid date.' });
      }
      prescription.prescriptionDate = new Date(prescriptionDate);
    }
    if (notes !== undefined) prescription.notes = notes.trim();
    if (relatedMedicineId !== undefined) prescription.relatedMedicineId = relatedMedicineId || undefined;
    if (ocrText !== undefined) prescription.ocrText = ocrText.trim();
    if (ocrVerified !== undefined) prescription.ocrVerified = ocrVerified === true || ocrVerified === 'true';
    if (req.file) {
      prescription.imagePath = `/uploads/prescriptions/${req.file.filename}`;
    }

    if (prescription.ocrText && !prescription.ocrVerified) {
      return res.status(400).json({
        success: false,
        message: 'You must verify the OCR text before saving the prescription',
      });
    }

    await prescription.save();
    await prescription.populate('relatedMedicineId', 'medicineName strength form');
    res.json({ success: true, data: prescription });
  } catch (err) {
    next(err);
  }
};

exports.deletePrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!prescription) {
      return res.status(404).json({ success: false, message: 'Prescription not found' });
    }
    res.json({ success: true, message: 'Prescription deleted successfully' });
  } catch (err) {
    next(err);
  }
};
