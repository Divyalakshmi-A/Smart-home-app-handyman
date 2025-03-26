const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/create-invoice-details');

/**
 * Handles order creation: stores invoiceItems, serviceDetails, and Due Date.
 */
const createInvoiceDetails = async (handymanId, booking_id, invoiceItems, serviceDetails) => {
  const db = await model.initializeModels();
  const transaction = await db.sequelize.transaction();

  try {
    // Fetch booking details along with existing invoices
    const bookingDetails = await db.booking.findOne({
      'where':{'booking_id':booking_id},
      'attributes':['service_id', 'booking_status', 'booking_id'],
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

    // If invoices exist, throw an error
    if (bookingDetails && bookingDetails.invoices) {
      throw {'message':'Invoice already exists for this Booking ID', 'status':401};
    }

    if (!bookingDetails) throw {'message':'Booking details not found or unauthorized access.', 'status':403};
    
    if (bookingDetails.booking_status !== 'Completed') throw {'message':'Invoice generation is only allowed for completed bookings.', 'status':400};
          
    const {totalAmount} = utils.calculateTotalAmount(serviceDetails, invoiceItems);

    // Store invoice details with pre-calculated total amount
    const serviceDetailsData = await utils.storeserviceDetails(serviceDetails, booking_id, totalAmount, db, transaction);
    const invoice_id = serviceDetailsData.invoice_id; 

    if (invoiceItems && invoiceItems.length > 0) {
      await utils.storeinvoiceItems(invoice_id, invoiceItems, db, transaction);
    }

    await transaction.commit();

    return {
      'message':'Invoice details stored successfully',
      'status':200
    };
  } catch (error) {
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error in createInvoiceDetails:', error);
    throw error;
  }
};

module.exports = {createInvoiceDetails};


