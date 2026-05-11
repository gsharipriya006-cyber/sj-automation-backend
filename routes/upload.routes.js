const r = require('express').Router();
const upload = require('../middleware/upload');
const { protect, adminOnly } = require('../middleware/auth');
r.post('/', protect, adminOnly, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
});
r.post('/multiple', protect, adminOnly, upload.array('files', 10), (req, res) => {
  res.json({ files: req.files.map(f => ({ url: `/uploads/${f.filename}`, filename: f.filename })) });
});
module.exports = r;
