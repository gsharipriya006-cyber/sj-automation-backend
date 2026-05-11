const Quotation = require('../models/Quotation');
const { generateQuotationPDF } = require('../utils/pdfGenerator');
const { sendMail } = require('../utils/mailer');

exports.create = async (req, res) => {
  const count = await Quotation.countDocuments();
  const quoteNumber = 'SJ-Q-' + String(1001 + count);
  const q = await Quotation.create({ ...req.body, quoteNumber });
  res.status(201).json(q);
};
exports.list = async (_, res) => res.json(await Quotation.find().sort('-createdAt'));
exports.get = async (req, res) => res.json(await Quotation.findById(req.params.id));
exports.update = async (req, res) => res.json(await Quotation.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.remove = async (req, res) => { await Quotation.findByIdAndDelete(req.params.id); res.json({ ok: true }); };

exports.pdf = async (req, res) => {
  const q = await Quotation.findById(req.params.id);
  if (!q) return res.status(404).json({ message: 'Not found' });
  const buf = await generateQuotationPDF(q);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${q.quoteNumber}.pdf`);
  res.send(buf);
};

exports.sendEmail = async (req, res) => {
  const q = await Quotation.findById(req.params.id);
  if (!q) return res.status(404).json({ message: 'Not found' });
  const buf = await generateQuotationPDF(q);
  await sendMail({
    to: q.customerEmail,
    subject: `Quotation ${q.quoteNumber} from SJ Automation`,
    html: `<p>Dear ${q.customerName},</p><p>Please find attached your quotation <b>${q.quoteNumber}</b>.</p><p>Regards,<br/>SJ Automation</p>`,
    attachments: [{ filename: `${q.quoteNumber}.pdf`, content: buf }]
  });
  q.status = 'sent'; await q.save();
  res.json({ ok: true, message: 'Email sent' });
};
