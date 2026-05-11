exports.create = (Model) => async (req, res) => res.status(201).json(await Model.create(req.body));
exports.list   = (Model) => async (req, res) => res.json(await Model.find().sort('-createdAt'));
exports.get    = (Model) => async (req, res) => {
  const doc = await Model.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json(doc);
};
exports.update = (Model) => async (req, res) => res.json(await Model.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = (Model) => async (req, res) => { await Model.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
