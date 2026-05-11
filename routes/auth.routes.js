const r = require('express').Router();
const c = require('../controllers/authController');
const { protect } = require('../middleware/auth');
r.post('/login', c.login);
r.post('/send-otp', c.sendOtp);
r.post('/verify-otp', c.verifyOtp);
r.get('/me', protect, c.me);
module.exports = r;
