const PDFDocument = require('pdfkit');
exports.generateQuotationPDF = (q) => new Promise((resolve) => {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  const chunks = [];
  doc.on('data', c => chunks.push(c));
  doc.on('end', () => resolve(Buffer.concat(chunks)));

  doc.fillColor('#0ea5e9').fontSize(24).text('SJ AUTOMATION', { align: 'left' });
  doc.fillColor('#000').fontSize(10).text('Industrial Automation Solutions', { align: 'left' });
  doc.moveDown();
  doc.fontSize(16).text('QUOTATION', { align: 'right' });
  doc.fontSize(10).text(`Quote #: ${q.quoteNumber}`, { align: 'right' });
  doc.text(`Date: ${new Date(q.createdAt).toLocaleDateString()}`, { align: 'right' });
  doc.moveDown(2);
  doc.fontSize(12).text(`To: ${q.customerName}`);
  doc.fontSize(10).text(q.customerEmail);
  doc.text(q.customerPhone || '');
  doc.text(q.customerAddress || '');
  doc.moveDown();

  doc.fontSize(11).fillColor('#0ea5e9').text('Item', 50, doc.y, { continued: true, width: 240 });
  doc.text('Qty', 290, doc.y, { continued: true, width: 50 });
  doc.text('Price', 340, doc.y, { continued: true, width: 80 });
  doc.text('Total', 420, doc.y, { width: 80 });
  doc.fillColor('#000').moveTo(50, doc.y+2).lineTo(545, doc.y+2).stroke();
  doc.moveDown(0.5);

  let subtotal = 0;
  q.items.forEach(it => {
    const total = it.qty * it.price;
    subtotal += total;
    doc.fontSize(10).text(it.name, 50, doc.y, { continued: true, width: 240 });
    doc.text(String(it.qty), 290, doc.y, { continued: true, width: 50 });
    doc.text(`Rs. ${it.price}`, 340, doc.y, { continued: true, width: 80 });
    doc.text(`Rs. ${total}`, 420, doc.y, { width: 80 });
    doc.moveDown(0.5);
  });
  doc.moveDown();
  const discount = subtotal * (q.discount || 0) / 100;
  const taxable = subtotal - discount;
  const tax = taxable * (q.tax || 0) / 100;
  const grand = taxable + tax;
  doc.text(`Subtotal: Rs. ${subtotal.toFixed(2)}`, { align: 'right' });
  doc.text(`Discount (${q.discount||0}%): -Rs. ${discount.toFixed(2)}`, { align: 'right' });
  doc.text(`Tax (${q.tax||0}%): Rs. ${tax.toFixed(2)}`, { align: 'right' });
  doc.fontSize(13).fillColor('#0ea5e9').text(`Grand Total: Rs. ${grand.toFixed(2)}`, { align: 'right' });
  doc.moveDown(2).fillColor('#666').fontSize(9).text('Thank you for your business!', { align: 'center' });
  doc.end();
});
