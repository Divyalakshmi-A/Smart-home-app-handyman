const Stripe = require('stripe');

const utils = require('../stripe/create-payment-intents');
const {getDefaultPaymentMethod} = require('../stripe/get-default-payment-method');

/**
 * Stores the Stripe payment ID against a booking record.
 *
 * Errors are logged but not thrown, as storing the payment ID is non-blocking —
 * the lead charge is already successful and the booking accept process will continue.
 * 
 * @param {string} paymentId - The ID of the Stripe payment intent.
 * @param {number} booking_id - The ID of the service booking.
 * @param {object} db - The database connection object.
 * @param {object} transaction - The Sequelize transaction object to ensure atomic operation.
 * @returns {Promise<boolean>} - Returns true if the payment ID is successfully stored.
 */
const storeLeadChargePaymentId = async (paymentId, booking_id, db, transaction) => {
  try {
    // Store the lead charge payment ID in the corresponding booking record
    const result = await db.booking.update(
      {'lead_charge_payment_id':paymentId},
      {'where':{booking_id}, transaction}
    );

    // eslint-disable-next-line no-console
    if (result[0] === 0) console.warn(`Warning: Payment ID (${paymentId}) not stored for booking ID ${booking_id}`);

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Failed to store payment ID (${paymentId}) for booking ID ${booking_id}:`, error);
    return;
  }
};

/**
 * Debits the lead charge from a specific handyman's saved credit card.
 *
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} booking_id - The unique ID of the booking.
 * @param {object} db - The database connection object.
 * @param {object} transaction - The Sequelize transaction object to ensure atomic operation.
 * @returns {Promise<boolean>} - Returns true once the lead charge is successfully debited.
 * @throws {Error} - Throws an error if credit card details are missing or the payment fails.
 */
const debitLeadCharge = async (handyman_id, booking_id, db, transaction) => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    // Get the card details for a handyman
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handyman_id}
    });
    
    // If no card is found, throw an error. Only handyman who added their credit card details can able to accept a booking
    if (!creditCardDetails || !creditCardDetails?.is_available || !creditCardDetails?.customer_id) 
      throw {'status':400, 'message':'To accept a booking, your credit card must be added to your profile'};

    /**
     * Retrieve customer details from Stripe to access their default payment method.
     * If no default payment method is found, the booking acceptence cannot proceed.
     */
    const {paymentMethod} = await getDefaultPaymentMethod(creditCardDetails.customer_id, stripe);

    // Retrieve the lead charge value from admin settings
    const leadChargeSetting = await db.adminSettings.findOne({
      'where':{'key':'Lead Charge'}
    });

    // If the lead charge is not configured in admin settings or invalid, default to $10
    const leadCharge = (!leadChargeSetting || isNaN(+leadChargeSetting?.value)) ? 10 : +leadChargeSetting.value;

    // Charge the handyman's saved card with the lead charge
    const paymentIntentResponse = await utils.createPaymentIntents(creditCardDetails.customer_id, leadCharge, paymentMethod, stripe);
  
    // Store the payment intent ID in the booking
    await storeLeadChargePaymentId(paymentIntentResponse.id, booking_id, db, transaction);

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {debitLeadCharge};