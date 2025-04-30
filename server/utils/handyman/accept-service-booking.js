const moment = require('moment');

const update = require('./update-service-booking-status');
const utils = require('../../services/stripe/create-payment-intents');

/**
 * Debits the lead charge from a specific handyman's saved credit card.
 *
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {object} db - The database connection object.
 * @returns {Promise<boolean>} - Returns true once the lead charge is successfully debited.
 * @throws {Error} - Throws an error if credit card details are missing or the payment fails.
 */
const debitLeadCharge = async (handyman_id, db) => {
  try {
    // Get the card details for a handyman
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handyman_id}
    });
    
    // If no card is found, throw an error. Only handyman who added their creadit card details can able to accept a booking
    if (!creditCardDetails) throw {'status':400, 'message':'You have not added your credit card details yet'};

    // Retrieve the lead charge value from admin settings
    const leadChargeSetting = await db.adminSettings.findOne({
      'where':{'key':'Lead Charge'}
    });

    if (!leadChargeSetting || isNaN(+leadChargeSetting?.value)) throw {'status':500, 'message':'Lead charge configuration is missing or invalid.'};

    // Charge the handyman's saved card with the lead charge
    await utils.createPaymentIntents(creditCardDetails.customer_id, +leadChargeSetting.value);
  
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Accepts a service booking if the booking date is today or in the future.
 * Rejects the booking if the date is in the past.
 * @param {string} booking_id - The ID of the service booking.
 * @param {string} serviceDate - The date of the service booking in 'YYYY-MM-DD' format.
 * @param {string} status - The status to update the booking to (e.g., 'Accepted').
 * @param {object} db - The database connection object.
 * @param {string} handyman_id - The unique ID of the Handyman.
 * @param {string} user_id - The unique ID of the User. 
 * @returns {Promise<object>} - The result of the status update.
 * @throws {Error} - Throws an error if the booking is expired or update fails.
 */
const acceptServiceBooking = async (booking_id, serviceDate, status, db, handyman_id, user_id) => {
  try {

    // Convert serviceDate to Moment.js and strip time (date only)
    const bookingDate = moment(serviceDate, 'YYYY-MM-DD').startOf('day');

    // Get current date (date only)
    const currentDate = moment().startOf('day');

    // Compare: Allow same day or future dates, but not past dates
    const isServiceBookingExpired = bookingDate.isBefore(currentDate);

    if (isServiceBookingExpired) throw {'status':400, 'message':'Service booking is expired'};

    // Charge the handyman a lead fee before confirming the booking
    await debitLeadCharge(handyman_id, db);

    // Update the booking status as "Accepted"
    const statusUpdationResponse= await update.updateServiceBookingStatus(booking_id, status, db, null, handyman_id, user_id);
    
    if (statusUpdationResponse[0] === 1) return {'status':200, 'message':'Service booking accepted successfully'};
    else throw {'status':400, 'message':'Failed to Accept service booking'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to Accept service booking: ', error);
    throw error;
  }

};

module.exports = {acceptServiceBooking};