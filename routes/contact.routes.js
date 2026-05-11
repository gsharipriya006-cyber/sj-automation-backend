const r = require('express').Router();
const c = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/auth');
r.post('/', c.submit);
r.get('/', protect, adminOnly, c.list);
r.put('/:id', protect, adminOnly, c.update);
r.delete('/:id', protect, adminOnly, c.remove);
module.exports = r;
