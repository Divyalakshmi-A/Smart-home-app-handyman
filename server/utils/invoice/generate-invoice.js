const PDFDocument = require('pdfkit');

const invoiceHeader = require('./invoice-content-creation/invoice-header');
const invoicerecipient = require('./invoice-content-creation/invoice-recipient');
const invoiceTable = require('./invoice-content-creation/invoice-table');
const invoiceFooter = require('./invoice-content-creation/invoice-footer');

/**
 * Generates a PDF invoice based on the provided invoice data.
 * @param {object} invoiceRecipientDetails- The recipient data contains the booking details
 * @param {Array} invoiceItems - List of invoice items, including item name, quantity, and unit cost
 * @param {object} storedInvoiceDetails - Service-related details such as duration, price per hour, and due date
 * @param {number} totalDurationPrice - The total duration price
 * @param {number} totalItemCost - The total item cost
 * @param {number} totalAmount - The total amount 
 * @param {string} booking_id - The unique booking ID
 * @param {string} invoice_id - The unique invoice ID
 * @returns {Buffer} - The generated PDF buffer
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateInvoice  = async (invoiceRecipientDetails, invoiceItems, storedInvoiceDetails, totalDurationPrice, totalItemCost, totalAmount, booking_id, invoice_id) => {
  try {
    // Check if booking data is available
    const bookingDetails = invoiceRecipientDetails?.services?.[0]?.bookings?.[0];
    if (!bookingDetails) throw new Error('Booking details not found');

    // Create a new PDF document
    const doc = new PDFDocument({'size':'A4', 'margin':50});

    // Buffer to store the generated PDF
    const chunks = [];

    // Add data event listener to capture PDF data chunks and store them
    doc.on('data', (chunk) => chunks.push(chunk));

    // eslint-disable-next-line no-console
    doc.on('end', () => console.log('PDF generation completed'));

    invoiceHeader.generateHeader(doc, booking_id, invoice_id);
    invoicerecipient.generateRecipient(doc, invoiceRecipientDetails, bookingDetails);
    invoiceTable.generateTable(doc, storedInvoiceDetails, invoiceItems);
    invoiceFooter.generateFooter(doc, totalItemCost, totalDurationPrice, totalAmount);

    doc.end();

    // Return the PDF buffer
    return new Promise((resolve, reject) => {
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (error) => reject(error));
    });

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error generating PDF:', error);
    throw error;
  }
};

module.exports = {generateInvoice};
