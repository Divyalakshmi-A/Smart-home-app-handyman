const style = require('./invoice-style');

/**
 * Generates the footer section of the PDF invoice.
 * @param {object} doc - PDFKit document instance.
 * @param {number} totalItemCost - The total item cost
 * @param {number} totalDurationPrice - The total duration price
 * @param {number} totalAmount - The total amount
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateFooter = async (doc, totalItemCost, totalDurationPrice, totalAmount) => {
  try {
    // Move to the 7th line after the table 
    doc.moveDown(7);

    // Set starting positions
    const labelX = 400;
    const valueX = 500;

    // doc y means from the current position of the doc it will move down
    doc.y-= 30;

    // Right side: Item total, Service total, Total
    doc.moveDown(2);
    doc.fontSize(style.secondaryFontSize)
      .text('Item Total', labelX-27, doc.y)
      .text(`$${totalItemCost.toFixed(2)}`, valueX-20, doc.y-12, {'align':'right'});

    doc.moveDown(0.5);
    doc.fontSize(style.secondaryFontSize).font(style.primaryFont)
      .text('Service Total', labelX-27, doc.y)
      .text(`$${totalDurationPrice.toFixed(2)}`, valueX-20, doc.y-12, {'align':'right'});

    doc.moveDown(0.5).fontSize(5).text('------------------------------------------------------------------------------------------------------', labelX-27, doc.y-5);

    doc.moveDown(0.5);
    doc.fontSize(style.secondaryFontSize).fillColor(style.primaryColor).font(style.secondaryFont)
      .text('Total', labelX-27, doc.y, {'bold':true})
      .text(`$${totalAmount.toFixed(2)}`, valueX-20, doc.y-12, {'align':'right'}, {'bold':true});

    doc.moveDown(0.5).fontSize(5).text('------------------------------------------------------------------------------------------------------', labelX-27, doc.y-5);

    // Left side: Thank you message
    doc.moveDown(7);
    doc.fontSize(style.secondaryFontSize).font(style.secondaryFont)
      .text('Thank you for your business.', 50, doc.y+50, {'bold':false});
  } catch (error){
    // eslint-disable-next-line no-console
    console.log('Error while generating footer section', error);
    throw error;
  }
};

module.exports = {generateFooter};