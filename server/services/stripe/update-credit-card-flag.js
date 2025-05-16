const dbModel = require('../../models/db-connection');

/**
 * Update the credit card availability
 * @param {number} handyman_id - The unique ID of the handyman
 */
const updateCreditCardFlag = async (handyman_id) => {
  try {
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Check if credit card details exist
    const handyman = await db.creditCardDetails.findOne({'where':{handyman_id}, 'attributes':['is_available']});

    // Throw error if credit card details not found
    if (!handyman) throw {'message':'Credit card details not found', 'status':400};

    // Throw error if credit card details already available
    if (handyman.is_available === true) throw {'message':'Credit card details already available', 'status':400};

    // Update the credit card availability 
    const updateCreditCard = await db.creditCardDetails.update({'is_available':true}, {'where':{handyman_id}, 'validate':false});

    // Throw error if credit card details not updated
    if (!updateCreditCard) throw {'message':'Failed to update credit card details', 'status':400};

    return {'message':'Credit card details updated successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error updating credit card details: ', error);
    throw error;
  }
};

module.exports = {updateCreditCardFlag};