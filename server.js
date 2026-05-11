require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const seedAdmin = require('./utils/seedAdmin');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const limiter = rateLimit({ windowMs: 15*60*1000, max: 300 });
app.use('/api/', limiter);

app.get('/', (_, res) => res.json({ status: 'SJ Automation API running' }));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/catalogues', require('./routes/catalogue.routes'));
app.use('/api/quotations', require('./routes/quotation.routes'));
app.use('/api/contacts', require('./routes/contact.routes'));
app.use('/api/careers', require('./routes/career.routes'));
app.use('/api/upload', require('./routes/upload.routes'));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(async () => {
  await seedAdmin();
  app.listen(PORT, () => console.log(`API running on :${PORT}`));
});
