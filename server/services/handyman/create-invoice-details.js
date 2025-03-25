const model = require('../../models/db-connection');
// const utils = require('../../utils/user/create-order');

/**
 * Handles order creation: stores LineItems, Duration, and Due Date.
 */
const createInvoiceDetails = async (handymanId) => {
  const db = await model.initializeModels();
 // const transaction = await db.sequelize.transaction();

  try {
    const bookingDetails = await db.handymanServices.findOne({
      'handyman_id':handymanId,
      'attributes':['service_id'],
      'include':[
        {
          'model':db.booking,
          'as':'bookings',
          'attributes':['booking_id', 'booking_status']
        }
      ]
    });
    
    if (!bookingDetails) {
      throw {'status':403, 'message':'No completed bookings found for this handyman'};
    }
    
    
    if (!bookingDetails) {
      throw {'status':403, 'message':'Invalid booking or unauthorized handyman'};
    }
      
    // // Process LineItems
    // const lineItemsData = await utils.storeLineItems(LineItems, handymanId, db, transaction);

    // // Process Duration
    // const durationData = await utils.storeDuration(Duration, handymanId, db, transaction);

    // // Process Due Date
    // const dueDateData = await utils.storeDueDate(dueDate, handymanId, db, transaction);

    // await transaction.commit();

    return {
      'message':'successfully',
      'status':200
      // 'data':{lineItemsData, durationData, dueDateData}
    };
  } catch (error) {
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error in createOrder:', error);
    throw error;
  }
};

module.exports = {createInvoiceDetails};
