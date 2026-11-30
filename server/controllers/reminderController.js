const nodemailer = require('nodemailer');
const DoseLog = require('../models/DoseLog');

function getTodayBounds() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

exports.getUpcomingReminders = async (req, res, next) => {
  try {
    const { start, end } = getTodayBounds();
    const doses = await DoseLog.find({
      userId: req.user.id,
      scheduledDate: { $gte: start, $lte: end },
    })
      .populate('medicineId', 'medicineName strength form')
      .populate('scheduleId', 'frequency status')
      .sort({ scheduledTime: 1 });

    const now = new Date();
    const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const reminders = doses.map((dose) => {
      let reminderStatus = 'Completed';
      if (dose.status === 'Pending') {
        reminderStatus = dose.scheduledTime <= currentHHMM ? 'Due' : 'Upcoming';
      } else if (dose.status === 'Skipped') {
        reminderStatus = 'Skipped';
      }
      return {
        _id: dose._id,
        medicine: dose.medicineId,
        schedule: dose.scheduleId,
        scheduledDate: dose.scheduledDate,
        scheduledTime: dose.scheduledTime,
        doseStatus: dose.status,
        reminderStatus,
        takenAt: dose.takenAt,
      };
    });

    res.json({ success: true, data: reminders });
  } catch (err) {
    next(err);
  }
};

exports.sendEmailReminder = async ({ to, medicineName, scheduledTime }) => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"MediTracker" <${process.env.SMTP_USER}>`,
    to,
    subject: `MediTracker Reminder: ${medicineName} at ${scheduledTime}`,
    text: `This is a reminder for your scheduled entry: ${medicineName} at ${scheduledTime}.\n\nNote: MediTracker is a record-keeping and reminder tool only and does not provide medical advice.`,
  });

  return true;
};
