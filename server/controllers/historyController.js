const DoseLog = require('../models/DoseLog');

exports.getHistory = async (req, res, next) => {
  try {
    const { startDate, endDate, status, search, page = 1, limit = 20 } = req.query;
    const filter = { userId: req.user.id };

    if (status && ['Pending', 'Taken', 'Skipped'].includes(status)) {
      filter.status = status;
    }

    if (startDate || endDate) {
      filter.scheduledDate = {};
      if (startDate && !isNaN(Date.parse(startDate))) {
        const s = new Date(startDate);
        s.setHours(0, 0, 0, 0);
        filter.scheduledDate.$gte = s;
      }
      if (endDate && !isNaN(Date.parse(endDate))) {
        const e = new Date(endDate);
        e.setHours(23, 59, 59, 999);
        filter.scheduledDate.$lte = e;
      }
      if (Object.keys(filter.scheduledDate).length === 0) {
        delete filter.scheduledDate;
      }
    }

    let logs = await DoseLog.find(filter)
      .populate('medicineId', 'medicineName genericName strength form')
      .populate('scheduleId', 'frequency status')
      .sort({ scheduledDate: -1, scheduledTime: -1 });

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      logs = logs.filter((log) => {
        const name = log.medicineId?.medicineName?.toLowerCase() || '';
        const generic = log.medicineId?.genericName?.toLowerCase() || '';
        return name.includes(q) || generic.includes(q);
      });
    }

    const total = logs.length;
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const startIdx = (pageNum - 1) * limitNum;
    const paginated = logs.slice(startIdx, startIdx + limitNum);

    res.json({
      success: true,
      data: paginated,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
      },
    });
  } catch (err) {
    next(err);
  }
};
