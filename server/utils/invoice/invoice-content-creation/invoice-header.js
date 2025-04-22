const path = require('path');
const moment = require('moment');

const style = require('./invoice-style');

/**
 * Generates the header section of the PDF invoice.
 * @param {object} doc - PDFKit document instance.
 * @param {string} booking_id - The unique booking ID.
 * @param {string} invoice_id - The unique invoice ID.
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateHeader = (doc, booking_id, invoice_id) => {
  try {
    // Get the logo using absolute path
    const logoPath = path.join(__dirname, './assets/SumatoConnect-E9.png'); 
    // Get the current date
    const invoiceDate = moment.utc().format('ddd MMM DD YYYY');

    /**
     * Header Section
     * Includes the logo, company name, invoice number, and date.
     */
    doc.image(logoPath, 40, 10, {'width':100}); 
    doc.fontSize(15).fillColor(style.primaryColor).text(`${process.env.COMPANY_NAME}`, 130, 50, {'align':'left'});
    doc.fontSize(15).fillColor(style.primaryColor).text('INVOICE', 110, 40, {'align':'right'});
    doc.fontSize(style.secondaryFontSize).fillColor(style.primaryColor).text(`${process.env.COMPANY_EMAIL}`, {'align':'right'});
    doc.fontSize(style.secondaryFontSize).fillColor(style.primaryColor).text(`#invoice${invoice_id || ''}`, 110, 80, {'align':'right'})
      .text(`BookingId:${booking_id || ''}`, {'align':'right'})
      .text(`${invoiceDate}`, {'align':'right'})
      .moveDown();
  } catch (error){
    // eslint-disable-next-line no-console
    console.log('Error in generateHeader', error);
    throw error;
  }
};

module.exports = {generateHeader};