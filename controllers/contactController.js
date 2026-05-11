const Contact = require('../models/Contact');
const { sendMail } = require('../utils/mailer');
exports.submit = async (req, res) => {
  const c = await Contact.create(req.body);
  await sendMail({
    to: process.env.ADMIN_EMAIL,
    subject: `New Contact: ${c.subject || c.name}`,
    html: `<h3>New enquiry</h3><p><b>Name:</b> ${c.name}</p><p><b>Email:</b> ${c.email}</p><p><b>Phone:</b> ${c.phone}</p><p><b>Message:</b><br/>${c.message}</p>`
  }).catch(()=>{});
  res.status(201).json({ ok: true });
};
exports.list = async (_, res) => res.json(await Contact.find().sort('-createdAt'));
exports.update = async (req, res) => res.json(await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = async (req, res) => { await Contact.findByIdAndDelete(req.params.id); res.json({ ok: true }); };
