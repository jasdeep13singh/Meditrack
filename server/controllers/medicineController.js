const Medicine = require('../models/Medicine');
const Schedule = require('../models/Schedule');
const DoseLog = require('../models/DoseLog');

exports.getMedicines = async (req, res, next) => {
  try {
    const filter = { userId: req.user.id };
    if (req.query.search && req.query.search.trim()) {
      const regex = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [{ medicineName: regex }, { genericName: regex }];
    }
    const medicines = await Medicine.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: medicines });
  } catch (err) {
    next(err);
  }
};

exports.createMedicine = async (req, res, next) => {
  try {
    const { medicineName, genericName, strength, form, notes } = req.body;
    if (!medicineName || !medicineName.trim()) {
      return res.status(400).json({ success: false, message: 'Please enter the medicine name.' });
    }

    const medicine = await Medicine.create({
      userId: req.user.id,
      medicineName: medicineName.trim(),
      genericName: genericName ? genericName.trim() : '',
      strength: strength ? strength.trim() : '',
      form: form || 'Tablet',
      notes: notes ? notes.trim() : '',
    });

    res.status(201).json({ success: true, data: medicine });
  } catch (err) {
    next(err);
  }
};

exports.updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, userId: req.user.id });
    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine record not found' });
    }

    const { medicineName, genericName, strength, form, notes } = req.body;
    if (medicineName !== undefined && !medicineName.trim()) {
      return res.status(400).json({ success: false, message: 'Please enter the medicine name.' });
    }

    if (medicineName !== undefined) medicine.medicineName = medicineName.trim();
    if (genericName !== undefined) medicine.genericName = genericName.trim();
    if (strength !== undefined) medicine.strength = strength.trim();
    if (form !== undefined) medicine.form = form;
    if (notes !== undefined) medicine.notes = notes.trim();

    await medicine.save();
    res.json({ success: true, data: medicine });
  } catch (err) {
    next(err);
  }
};

exports.deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine record not found' });
    }

    // Clean up related schedules and pending dose logs safely
    await Schedule.deleteMany({ medicineId: medicine._id, userId: req.user.id });
    await DoseLog.deleteMany({ medicineId: medicine._id, userId: req.user.id, status: 'Pending' });

    res.json({ success: true, message: 'Medicine deleted successfully' });
  } catch (err) {
    next(err);
  }
};
