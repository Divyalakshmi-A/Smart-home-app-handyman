const style = require('./invoice-style');

/**
 * Generates the header section of the PDF invoice.
 * @param {object} doc - PDFKit document instance.
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateHeader = (doc) => {
  try {
    doc.fontSize(20).fillColor(style.primaryColor).text(`${process.env.COMPANY_NAME}`, {'align':'left'});
    doc.fontSize(style.secondaryFontSize).fillColor(style.primaryColor)
      .text(`${process.env.COMPANY_EMAIL}`, {'align':'right'})
      .moveDown();
  } catch (error){
    // eslint-disable-next-line no-console
    console.log('Error in generateHeader', error);
    throw error;
  }
};

module.exports = {generateHeader};