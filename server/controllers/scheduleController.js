const Schedule = require('../models/Schedule');
const Medicine = require('../models/Medicine');
const DoseLog = require('../models/DoseLog');

function getTodayBounds() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

exports.getSchedules = async (req, res, next) => {
  try {
    const schedules = await Schedule.find({ userId: req.user.id })
      .populate('medicineId', 'medicineName strength form')
      .sort({ time: 1 });
    res.json({ success: true, data: schedules });
  } catch (err) {
    next(err);
  }
};

exports.createSchedule = async (req, res, next) => {
  try {
    const { medicineId, startDate, endDate, time, frequency, status } = req.body;

    if (!medicineId) {
      return res.status(400).json({ success: false, message: 'Please select a medicine.' });
    }
    if (!startDate || isNaN(Date.parse(startDate)) || !time || !/^\d{2}:\d{2}$/.test(time)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid date and time.' });
    }
    if (endDate && isNaN(Date.parse(endDate))) {
      return res.status(400).json({ success: false, message: 'Please enter a valid end date.' });
    }

    const medicine = await Medicine.findOne({ _id: medicineId, userId: req.user.id });
    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Selected medicine not found' });
    }

    const schedule = await Schedule.create({
      userId: req.user.id,
      medicineId,
      startDate: new Date(startDate),
      endDate: endDate ? new Date(endDate) : undefined,
      time,
      frequency: frequency || 'Daily',
      status: status || 'Active',
    });

    await schedule.populate('medicineId', 'medicineName strength form');

    // Automatically generate today's dose if active and startDate <= today
    const { start, end } = getTodayBounds();
    if (schedule.status === 'Active' && schedule.startDate <= end && (!schedule.endDate || schedule.endDate >= start)) {
      await DoseLog.create({
        userId: req.user.id,
        scheduleId: schedule._id,
        medicineId: schedule.medicineId._id,
        scheduledDate: start,
        scheduledTime: schedule.time,
        status: 'Pending',
      });
    }

    res.status(201).json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

exports.updateSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findOne({ _id: req.params.id, userId: req.user.id });
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }

    const { medicineId, startDate, endDate, time, frequency, status } = req.body;
    if (medicineId !== undefined) {
      const medicine = await Medicine.findOne({ _id: medicineId, userId: req.user.id });
      if (!medicine) {
        return res.status(404).json({ success: false, message: 'Selected medicine not found' });
      }
      schedule.medicineId = medicineId;
    }
    if (startDate !== undefined) {
      if (isNaN(Date.parse(startDate))) {
        return res.status(400).json({ success: false, message: 'Please enter a valid date.' });
      }
      schedule.startDate = new Date(startDate);
    }
    if (endDate !== undefined) {
      schedule.endDate = endDate ? new Date(endDate) : undefined;
    }
    if (time !== undefined) {
      if (!/^\d{2}:\d{2}$/.test(time)) {
        return res.status(400).json({ success: false, message: 'Please enter a valid time (HH:MM).' });
      }
      schedule.time = time;
    }
    if (frequency !== undefined) schedule.frequency = frequency;
    if (status !== undefined) schedule.status = status;

    await schedule.save();
    await schedule.populate('medicineId', 'medicineName strength form');
    res.json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

exports.deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    await DoseLog.deleteMany({ scheduleId: schedule._id, userId: req.user.id, status: 'Pending' });
    res.json({ success: true, message: 'Schedule deleted successfully' });
  } catch (err) {
    next(err);
  }
};

exports.generateDoses = async (req, res, next) => {
  try {
    const { start, end } = getTodayBounds();
    const activeSchedules = await Schedule.find({
      userId: req.user.id,
      status: 'Active',
      startDate: { $lte: end },
      $or: [{ endDate: { $exists: false } }, { endDate: null }, { endDate: { $gte: start } }],
    });

    let createdCount = 0;
    for (const sched of activeSchedules) {
      const existing = await DoseLog.findOne({
        userId: req.user.id,
        scheduleId: sched._id,
        scheduledDate: { $gte: start, $lte: end },
      });

      if (!existing) {
        await DoseLog.create({
          userId: req.user.id,
          scheduleId: sched._id,
          medicineId: sched.medicineId,
          scheduledDate: start,
          scheduledTime: sched.time,
          status: 'Pending',
        });
        createdCount++;
      }
    }

    res.json({
      success: true,
      generatedCount: createdCount,
      message: createdCount > 0 ? `Generated ${createdCount} dose(s) for today` : 'All doses for today are already generated',
    });
  } catch (err) {
    next(err);
  }
};
