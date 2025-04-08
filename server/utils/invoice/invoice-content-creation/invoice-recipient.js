const style = require('./invoice-style');

/**
 * Generates the recipient section of the PDF invoice.
 * @param {object} doc - PDFKit document instance.
 * @param {object} invoiceRecipientDetails - It contains handyman first_name, last_name, email_id, contact_number and alternate_contact_number
 * @param {object} bookingDetails - It contains user.first_name, user.last_name, user.email_id, user.contact_number and user.alternate_contact_number
 * @param {number} booking_id - The unique ID of the booking
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateRecipient = (doc, invoiceRecipientDetails, bookingDetails, booking_id) => {
  try {
    // Handyman Info Section
    doc.text(`BookingId:${booking_id || ''}`, {'align':'right'});
    doc.fontSize(style.primaryFontSize).text('From:', {'bold':true}).moveDown(0.3)
      .fontSize(style.secondaryFontSize).font(style.primaryFont)
      .text(`${invoiceRecipientDetails?.first_name || ''} ${invoiceRecipientDetails?.last_name|| ''}`)
      .text(`${invoiceRecipientDetails?.email_id || ''}`)
      .text(`${invoiceRecipientDetails?.contact_number || ''}`)
      .text(`${invoiceRecipientDetails?.alternate_contact_number || ''}`)
      .moveDown();

    // User Info Section
    doc.fontSize(style.primaryFontSize).text('To:', {'bold':true}).moveDown(0.3)
      .fontSize(style.secondaryFontSize).font(style.primaryFont)
      .text(`${bookingDetails.user.first_name || ''} ${bookingDetails.user.last_name  || ''}`)
      .text(`${bookingDetails.user.email_id || ''}`)
      .text(`${bookingDetails.user.contact_number || ''}`)
      .text(`${bookingDetails?.user?.alternate_contact_number || ''}`)
      .moveDown();
  } catch (error) {
  // eslint-disable-next-line no-console
    console.log('Error in generateRecipient', error);
    throw error;
  }
};

module.exports = {generateRecipient};