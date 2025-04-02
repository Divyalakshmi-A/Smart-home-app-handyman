const dbModel = require('../../models/db-model');
const moment = require('moment');


const jobMakingBookingStatusExpired = async () => {

  try {
    // Calling the Initialized Models
    const db = await dbModel.initializeModels();

    const result = await db.booking.update({'booking_status':'Expired'}, {'where':{'booking_status':'Pending' && service_date < moment().format('YYYY-MM-DD').isAfter(moment().format('YYYY-MM-DD'))}});
  
    return result;
  } catch (error) {
  // eslint-disable-next-line no-console
    console.error('Error in jobMakingBookingStatusExpired', error);
    throw error;
  }
};

module.exports = jobMakingBookingStatusExpired;