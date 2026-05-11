const bcrypt = require('bcryptjs');
const User = require('../models/User');
module.exports = async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  if (!email) return;
  const exists = await User.findOne({ email });
  if (exists) return;
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 10);
  await User.create({ name: 'Super Admin', email, password: hash, role: 'admin' });
  console.log('Default admin seeded:', email);
};
