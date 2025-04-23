const dbmodel = require('../../models/db-connection');

/**
 * Gets the user and handyman details for a booking.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} booking_id - The unique ID of the booking.
 * @returns {Object} - The recipient contains first name, last name, email, contact number and alternate contact number of the user and handyman.
 * @throws {Error} - Throws an error if the invoice is not found.
 */
const recipientDetails = async (handyman_id, booking_id) => {
  try {
    // Initialize models
    const db = await dbmodel.initializeModels();
 
    // Get the user and handyman details    
    const recipient = await db.handymanInfo.findOne({
      'attributes':['first_name', 'last_name', 'email_id', 'contact_number', 'alternate_contact_number', 'handyman_id', 'business_name'],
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

    // Throw error if recipient not found
    if (!recipient) throw new Error('Handyman and user details not found');

    return recipient;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving invoice', error);
    throw error;
  }
};

module.exports = {recipientDetails};