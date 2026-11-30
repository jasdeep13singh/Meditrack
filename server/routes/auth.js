const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { register, login, demoLogin, getMe } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.post('/demo-login', demoLogin);
router.get('/me', auth, getMe);

module.exports = router;
