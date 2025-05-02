const utils = require('../../services/stripe/create-payment-intents');

/**
 * Stores the Stripe payment ID against a booking record.
 *
 * @param {string} paymentId - The ID of the Stripe payment intent.
 * @param {number} booking_id - The ID of the service booking.
 * @param {object} db - The database connection object.
 * @returns {Promise<boolean>} - Returns true if the payment ID is successfully stored.
 * @throws {Error} - Throws an error if the update fails.
 */
const storeLeadChargePaymentId = async (paymentId, booking_id, db) => {
  try {
    const result = await db.booking.update(
      {'lead_charge_payment_id':paymentId},
      {'where':{booking_id}}
    );

    // Ensure the update affected at least one row
    if (result[0] === 0) throw {'status':400, 'message':'Failed to store payment ID in booking record'};

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing payment ID:', error);
    throw error;
  }
};

/**
 * Debits the lead charge from a specific handyman's saved credit card.
 *
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} booking_id - The unique ID of the booking.
 * @param {object} db - The database connection object.
 * @returns {Promise<boolean>} - Returns true once the lead charge is successfully debited.
 * @throws {Error} - Throws an error if credit card details are missing or the payment fails.
 */
const debitLeadCharge = async (handyman_id, booking_id, db) => {
  try {
    let leadCharge;
    
    // Get the card details for a handyman
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handyman_id}
    });
    
    // If no card is found, throw an error. Only handyman who added their creadit card details can able to accept a booking
    if (!creditCardDetails) throw {'status':400, 'message':'To accept a booking, your credit card must be added to your profile'};

    // Retrieve the lead charge value from admin settings
    const leadChargeSetting = await db.adminSettings.findOne({
      'where':{'key':'Lead Charge'}
    });

    if (!leadChargeSetting || isNaN(+leadChargeSetting?.value)) leadCharge = 10;
    else leadCharge = +leadChargeSetting.value;

    // Charge the handyman's saved card with the lead charge
    const paymentIntentResponse = await utils.createPaymentIntents(creditCardDetails.customer_id, leadCharge);
  
    // Store the payment intent ID in the booking
    await storeLeadChargePaymentId(paymentIntentResponse.id, booking_id, db);

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {debitLeadCharge};