const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});
exports.sendMail = async ({ to, subject, html, attachments }) => {
  if (!process.env.SMTP_USER) { console.log('SMTP not configured, skipping mail'); return; }
  return transporter.sendMail({ from: process.env.MAIL_FROM, to, subject, html, attachments });
};
