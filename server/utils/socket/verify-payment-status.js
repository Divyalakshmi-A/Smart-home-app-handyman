const dbModel = require('../../models/db-connection');

const getPaymentStatus = async (chat_id) => {
  try {
    const db = await dbModel.initializeModels();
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


    if (!status) throw {'status':404, 'message':'No valid invoice found for this chat'};
  
    const paymentStatus = status?.booking?.invoices?.payment_status;
    return {paymentStatus};
  } catch (error) {
    throw error;
  }
};

module.exports = {getPaymentStatus};
