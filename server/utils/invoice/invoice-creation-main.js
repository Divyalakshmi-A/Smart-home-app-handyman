const EventEmitter = require('events');
const invoiceEmitter = new EventEmitter();

const recipient = require('./recipient-details');
const invoice = require('./generate-invoice');
const space = require('../../services/space/space-put-object');
const invoiceFilePath = require('./update-invoice-details');

/**
 * Retries a function up to `maxRetries` times if it throws an error.
 * @param {Function} operations - The function to retry
 * @param {Array} args - The arguments for the function
 * @returns {object} - That returns successful response or throws error
 * @throws {Error} - Throws the last error if all retries fail
 */
const resilientOperation = async function(operations, args) {

  // Define the maximum number of retries
  const maxRetries = `${process.env.RETRY_COUNT}`; 
  let retryCount = 0;

  // Retry when the function throws an error
  while (retryCount < maxRetries) {
    try {
      
      /**
       * Calls the provided function (`operations`) with the given arguments (`args`).
       * Fetching recipient details (`recipient.recipientDetails`)
       * Generating an invoice PDF (`invoice.generateInvoice`)
       * Uploading the PDF to DigitalOcean Spaces (`space.putObjectInSpace`)
       * If the function executes successfully, the result is returned immediately.
       * If it fails, the function is retried up to 3 times before throwing an error.
       */
      return await operations(...args);
    } catch (error) {
      retryCount++;
      // eslint-disable-next-line no-console
      console.error(`Error in ${operations.name} - Attempt ${retryCount}/${maxRetries}: ${error.message}`);

      // If the maximum number of retries has been reached, throw the error
      if (retryCount >= maxRetries) throw error; 
    }
  }
};

/**
 * Event emitter for invoice generation
 * @type {EventEmitter}
 * @event start - Event to indicate the start of the invoice generation process
 * @param {Object} invoiceDetails - The details of the invoice
 * @param {number} invoiceDetails.booking_id - The ID of the booking
 * @param {number} invoiceDetails.handyman_id - The ID of the handyman
 * @param {Array} invoiceDetails.invoiceItems - List of invoice items, including item name, quantity, and unit cost
 * @param {Object} invoiceDetails.storedInvoiceDetails - Service-related details such as duration, price per hour, and due date
 * @param {number} invoiceDetails.totalAmount - The total amount
 * @param {number} invoiceDetails.totalDurationPrice - The total duration price
 * @param {number} invoiceDetails.totalItemCost - The total item cost
 * @param {string} invoiceDetails.invoice_id - The unique invoice ID
 * @event end - Event to indicate the end of the invoice generation process contains successful response
 * @event error - Event to indicate an error in the invoice generation process
 */
invoiceEmitter.on('start', async (invoiceDetails) => {
  try {
    // Destructure invoice details
    const {handymanId, booking_id, invoiceItems, storedInvoiceDetails, totalAmount, totalDurationPrice, totalItemCost, invoice_id} = invoiceDetails;

    // Fetch recipient data
    const invoiceRecipientDetails = await resilientOperation(recipient.recipientDetails, [handymanId, booking_id]);
 
    // Generate PDF
    const pdfBuffer = await resilientOperation(invoice.generateInvoice, [invoiceRecipientDetails, invoiceItems, storedInvoiceDetails, totalDurationPrice, totalItemCost, totalAmount, booking_id, invoice_id]);
    
    // Throw error if PDF generation fails
    if (!pdfBuffer || pdfBuffer.length === 0) throw new Error('Failed to generate PDF buffer');

    // Pdf file format
    const pdfFile = {
      'originalname':`invoice_${booking_id}_${Date.now()}.pdf`,
      'mimeType':'application/pdf',
      'buffer':pdfBuffer,
      'size':pdfBuffer.length
    };

    // Upload PDF in Digital Ocean
    const fileUpload = await resilientOperation(space.putObjectInSpace, [pdfFile, 'handyman/documents/invoices']);

    // Throw error if PDF upload fails
    if (!fileUpload) throw new Error('Failed to upload PDF to Space');

    // Update invoice details
    await resilientOperation(invoiceFilePath.updateInvoiceDetails, [invoice_id, fileUpload]);

    // Emit end event
    invoiceEmitter.emit('end', fileUpload, booking_id);
  } catch (error) {
    invoiceEmitter.emit('error', error);
  }
});

// Event end handler to indicate the end of the invoice generation process
invoiceEmitter.on('end', (fileUpload, booking_id) => {
  // eslint-disable-next-line no-console
  console.log(`Process completed. PDF uploaded in: ${fileUpload} for the booking id: ${booking_id}`);
});

// Event error handler to indicate an error in the invoice generation process
invoiceEmitter.on('error', (error, booking_id) => {
  // eslint-disable-next-line no-console
  console.error(`Error: ${error.message} for the booking id: ${booking_id}`);
});

module.exports = {invoiceEmitter};
