const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/create-invoice-details');
const {invoiceEmitter} = require('../../utils/invoice/invoice-creation-main');
const pushNotification = require('../../utils/events/send-push-notification');

/**
 * @param {number} handymanId - The ID of the handyman associated with the booking.
 * @param {string} booking_id - The unique booking ID.
 * @param {Array} invoiceItems - List of invoice items, including item name, quantity, and unit cost.
 * @param {Object} invoiceDetails - Service-related details such as duration, price per hour, and due date.
 * @returns {Promise<Object>} - A response object with a success message and status.
 * @throws {Object} - Throws an error if any validation fails or a database operation encounters an issue.
 */
const createInvoiceDetails = async (handymanId, booking_id, invoiceItems, invoiceDetails) => {
  // Initialize database model
  const db = await model.initializeModels();

  // Start a transaction
  const transaction = await db.sequelize.transaction();

  try {
    /**
     * The booking does not have an existing invoice.
     * Handles order creation by storing invoice items, service details, and due date.
     * Fetches booking details along with any existing invoices.
     * Ensures an invoice does not already exist for the given booking.
     * Validates that the booking is completed before generating an invoice.
     * Calculates the total amount based on service details and invoice items.
     * Stores invoice details and associated line items in the database.
     */
    const bookingDetails = await db.booking.findOne({
      'where':{'booking_id':booking_id},
      'attributes':['service_id', 'booking_status', 'booking_id', 'user_id'],
      'include':[
        {
          'model':db.handymanServices,
          'as':'handymanServices',
          'where':{'handyman_id':handymanId} 
        },
        {
          'model':db.invoiceDetails,
          'as':'invoices',
          'attributes':['booking_id'] 
        }
      ]
    });

    // If an invoice already exists for this booking, prevent duplicate creation
    if (bookingDetails?.invoices) throw {'message':'Invoice detail already exists', 'status':409};

    // If the booking details are missing or the user is unauthorized, throw an error
    if (!bookingDetails) throw {'message':'Booking detail not found', 'status':400};

    // Ensure that invoice generation is only allowed for completed bookings
    if (bookingDetails.booking_status !== 'Completed') throw {'message':'Invoices can only be created once the booking is marked as completed', 'status':400};

    // Calculate total invoice amount including service duration cost and item costs
    const {totalAmount, totalDurationPrice, totalItemCost, pricePerHour, duration} = utils.calculateTotalAmount(invoiceDetails, invoiceItems);

    // Store invoice details in the database
    const storedInvoiceDetails = await utils.storeInvoiceDetails(booking_id, totalAmount, pricePerHour, duration, db, transaction);

    // Extract invoice_id from invoiceDetailsInfo
    const invoice_id = storedInvoiceDetails.invoice_id;

    // If there are invoice items, store them in the database
    if (invoiceItems && invoiceItems.length > 0) await utils.storeInvoiceItems(invoice_id, invoiceItems, db, transaction);

    // Commit the transaction upon successful execution
    await transaction.commit();

    // Emit the 'start' event to initiate invoice generation with the handymanId, booking_id, invoiceItems, invoiceDetailsInfo, totalAmount, totalDurationPrice, and totalItemCost
    invoiceEmitter.emit('start', {handymanId, booking_id, invoiceItems, storedInvoiceDetails, totalAmount, totalDurationPrice, totalItemCost});
    
    const notificationBody = `An invoice for Booking #${bookingDetails?.booking_id} has been generated. Please verify and complete the payment.`;

    /**
     * Emit a push notification to the user when an invoice is generated.
     * 
     * - user_id: the ID of the user who will receive the notification.
     * - title: the title of the notification 
     * - body: the message body of the notification.
     * - retryCount: tracks the number of retry attempts if sending fails.
     */
    pushNotification.pushNotificationEmitter.emit('push', {
      'user_id':bookingDetails?.user_id,
      'title':'Invoice Generated for Your Recent Booking',
      'body':notificationBody,
      // eslint-disable-next-line no-inline-comments, line-comment-position
      'retryCount':0 // Initialize retry count as 0
    });

    return {'message':'Invoice details added successfully', 'status':200};
  } catch (error) {
    // Rollback transaction in case of an error
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating invoice details:', error);
    throw error;
  }
};

module.exports = {createInvoiceDetails};
