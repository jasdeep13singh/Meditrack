const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUpcomingReminders } = require('../controllers/reminderController');

router.use(auth);
router.get('/upcoming', getUpcomingReminders);

module.exports = router;
