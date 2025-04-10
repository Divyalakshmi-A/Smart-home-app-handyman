const dbModel = require('../../models/db-connection');

/**
 * Get payment status for a specific chat
 * @param {string} chat_id - Unique ID for the chat
 * @returns {Object} paymentStatus
 * @throws {Error} - Throws error if payment status is not found
 */
const getPaymentStatus = async (chat_id) => {
  try {
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Get payment status 
    const status = await db.chat.findOne({
      'where':{chat_id},
      'include':[
        {
          'model':db.booking,
          'as':'booking',
          'include':[
            {
              'model':db.invoiceDetails,
              'as':'invoices',
              'attributes':['payment_status']
            }
          ]
        }
      ]
    });

    // Throw error if no valid invoice is found
    if (!status) throw {'status':404, 'message':'No valid invoice found for this chat'};
  
    // Return payment status
    const paymentStatus = status?.booking?.invoices?.payment_status;
    return {paymentStatus};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in getPaymentStatus:', error);
    throw error;
  }
};

module.exports = {getPaymentStatus};
