const r = require('express').Router();
const Catalogue = require('../models/Catalogue');
const f = require('../controllers/crudFactory');
const { protect, adminOnly } = require('../middleware/auth');
r.get('/', f.list(Catalogue));
r.post('/', protect, adminOnly, f.create(Catalogue));
r.put('/:id', protect, adminOnly, f.update(Catalogue));
r.delete('/:id', protect, adminOnly, f.remove(Catalogue));
module.exports = r;
