const r = require('express').Router();
const Career = require('../models/Career');
const f = require('../controllers/crudFactory');
const { protect, adminOnly } = require('../middleware/auth');
r.post('/', f.create(Career));
r.get('/', protect, adminOnly, f.list(Career));
r.delete('/:id', protect, adminOnly, f.remove(Career));
module.exports = r;
