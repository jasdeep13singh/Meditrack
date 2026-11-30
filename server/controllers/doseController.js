const DoseLog = require('../models/DoseLog');

function getTodayBounds() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

exports.getTodayDoses = async (req, res, next) => {
  try {
    const { start, end } = getTodayBounds();
    const doses = await DoseLog.find({
      userId: req.user.id,
      scheduledDate: { $gte: start, $lte: end },
    })
      .populate('medicineId', 'medicineName genericName strength form')
      .populate('scheduleId', 'frequency status')
      .sort({ scheduledTime: 1 });

    res.json({ success: true, data: doses });
  } catch (err) {
    next(err);
  }
};

exports.updateDoseStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Taken', 'Skipped'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid dose status' });
    }

    const dose = await DoseLog.findOne({ _id: req.params.id, userId: req.user.id });
    if (!dose) {
      return res.status(404).json({ success: false, message: 'Dose log not found' });
    }

    dose.status = status;
    dose.takenAt = status === 'Taken' ? new Date() : undefined;
    await dose.save();

    await dose.populate('medicineId', 'medicineName genericName strength form');
    await dose.populate('scheduleId', 'frequency status');

    res.json({ success: true, data: dose });
  } catch (err) {
    next(err);
  }
};
