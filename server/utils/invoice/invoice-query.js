const dbmodel = require('../../models/db-connection');

/**
 * Gets the invoice details for a specific booking.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} booking_id - The unique ID of the booking.
 * @returns {Promise<Object>} - The invoice details.
 * @throws {Error} - Throws an error if the invoice is not found.
 */
const queryInvoice = async (handyman_id, booking_id) => {
  try {
    // Initialize models
    const db = await dbmodel.initializeModels();
 
    // Fetch invoice from database    
    const invoice = await db.handymanInfo.findOne({
      'attributes':['first_name', 'last_name', 'email_id', 'contact_number', 'alternate_contact_number', 'handyman_id'],
      'where':{
        'handyman_id':handyman_id
      },
      'include':[
        {
          'model':db.handymanServices,
          'as':'services',
          'include':[
            { 
              'model':db.booking,
              'as':'bookings',
              'where':{'booking_id':booking_id},
              'attributes':['booking_id', 'booking_status', 'service_id', 'service_date', 'service_name', 'address_line1', 'address_line2', 'address_city', 'address_state', 'country', 'zip_code', 'createdAt', 'updatedAt'],
              'include':[
                {
                  'model':db.user,
                  'as':'user',
                  'attributes':['first_name', 'last_name', 'email_id', 'contact_number', 'alternate_contact_number']
                }
              ]
            }
          ]
        }
      ]
    });

    // Throw error if invoice not found
    if (!invoice) throw {'status':404, 'message':'Invoice not found'};

    return invoice;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving invoice', error);
    throw error;
  }
};

module.exports = {queryInvoice};