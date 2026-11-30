const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  generateDoses,
} = require('../controllers/scheduleController');

router.use(auth);
router.get('/', getSchedules);
router.post('/', createSchedule);
router.post('/generate-doses', generateDoses);
router.put('/:id', updateSchedule);
router.delete('/:id', deleteSchedule);

module.exports = router;
