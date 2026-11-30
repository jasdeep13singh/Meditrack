const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getTodayDoses, updateDoseStatus } = require('../controllers/doseController');

router.use(auth);
router.get('/today', getTodayDoses);
router.patch('/:id/status', updateDoseStatus);

module.exports = router;
