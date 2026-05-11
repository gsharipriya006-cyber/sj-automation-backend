const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendMail } = require('../utils/mailer');

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  res.json({ token: sign(user._id), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

exports.sendOtp = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Email not registered' });
  const otp = Math.floor(100000 + Math.random()*900000).toString();
  user.otp = otp; user.otpExpires = new Date(Date.now() + 10*60*1000);
  await user.save();
  await sendMail({ to: email, subject: 'SJ Automation OTP', html: `<h2>Your OTP: ${otp}</h2><p>Valid for 10 minutes.</p>` });
  res.json({ message: 'OTP sent' });
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.otp !== otp || user.otpExpires < new Date())
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  user.otp = null; user.otpExpires = null; await user.save();
  res.json({ token: sign(user._id), user: { id: user._id, email: user.email, role: user.role } });
};

exports.me = (req, res) => res.json(req.user);
