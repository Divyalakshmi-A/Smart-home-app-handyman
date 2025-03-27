const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/create-invoice-details');

/**
 * @param {number} handymanId - The ID of the handyman associated with the booking.
 * @param {string} booking_id - The unique booking ID.
 * @param {Array} invoiceItems - List of invoice items, including item name, quantity, and unit cost.
 * @param {Object} serviceDetails - Service-related details such as duration, price per hour, and due date.
 * @returns {Promise<Object>} - A response object with a success message and status.
 * @throws {Object} - Throws an error if any validation fails or a database operation encounters an issue.
 */
const createInvoiceDetails = async (handymanId, booking_id, invoiceItems, serviceDetails) => {
  // Initialize database connection and start a transaction
  const db = await model.initializeModels();
  const transaction = await db.sequelize.transaction();

  try {
    /**
     * The booking has no existing invoice.
     * Handles order creation by storing invoice items, service details, and due date.
     * Fetches booking details along with any existing invoices.
     * Ensures an invoice does not already exist for the given booking.
     * Validates that the booking is completed before generating an invoice.
     * Calculates the total amount based on service details and invoice items.
     * Stores invoice details and associated line items in the database.
     */
    const bookingDetails = await db.booking.findOne({
      'where':{'booking_id':booking_id},
      'attributes':['service_id', 'booking_status', 'booking_id'],
      'include':[
        {
          'model':db.handymanServices,
          'as':'handymanServices',
          // Ensures the handyman owns this booking
          'where':{'handyman_id':handymanId} 
        },
        {
          'model':db.invoiceDetails,
          'as':'invoices',
          // Checks if an invoice already exists for the booking
          'attributes':['booking_id'] 
        }
      ]
    });

    // If an invoice already exists, prevent duplicate invoice creation
    if (bookingDetails && bookingDetails.invoices) throw {'message':'Invoice already exists for this Booking ID', 'status':401};

    // If no booking details are found or access is unauthorized, throw an error
    if (!bookingDetails) throw {'message':'Booking details not found or unauthorized access.', 'status':403};

    // Ensure that invoice generation is only allowed for completed bookings
    if (bookingDetails.booking_status !== 'Completed') throw {'message':'Invoice generation is only allowed for completed bookings.', 'status':400};

    // Calculate total invoice amount including service duration cost and item costs
    const {totalAmount, pricePerHour, duration} = utils.calculateTotalAmount(serviceDetails, invoiceItems);

    // Store invoice details in the database
    const serviceDetailsInfo = await utils.storeserviceDetails(serviceDetails, booking_id, totalAmount, pricePerHour, duration, db, transaction);
    // Extract invoice_id from serviceDetailsInfo
    const invoice_id = serviceDetailsInfo.invoice_id;

    // If there are invoice items, store them in the database
    if (invoiceItems && invoiceItems.length > 0) await utils.storeinvoiceItems(invoice_id, invoiceItems, db, transaction);

    // Commit the transaction upon successful execution
    await transaction.commit();

    return {'message':'Invoice details added successfully', 'status':200};
  } catch (error) {
    // Rollback transaction in case of an error
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error in createInvoiceDetails:', error);
    throw error;
  }
};

module.exports = {createInvoiceDetails};
