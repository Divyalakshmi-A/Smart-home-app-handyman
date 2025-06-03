const model = require('../../models/db-connection');
const admin = require('../../utils/admin/get-booking-activity-stats');

const getBookingActivityStats = async () => {
  try {
    // Initialize Sequelize models from db-connection
    const db = await model.initializeModels();

    const [
      paymentMethodStatsForLastThreeMonth,
      bookingStatusForCurrentMonth
    ] = await Promise.all([
      admin.getPaymentMethodStatsForLastThreeMonths(db),
      admin.getBookingStatusStatsForCurrentMonth(db)
    ]);

    return {
      ...paymentMethodStatsForLastThreeMonth,
      ...bookingStatusForCurrentMonth
    };
  } catch (error) {
    console.error('Error fetching booking chart stats:', error);
    throw error;
  }
};

module.exports = {getBookingActivityStats};