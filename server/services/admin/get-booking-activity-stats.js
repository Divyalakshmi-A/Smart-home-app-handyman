const model = require('../../models/db-connection');
const admin = require('../../utils/admin/get-booking-activity-stats');

/**
 * Fetches and combines all booking-related activity statistics:
 * - Executes both payment method stats and booking status stats in parallel using Promise.all for efficiency.
 *
 * @returns {Promise<object>} An object containing combined statistics:
 *
 * @property {Array<object>} paymentMethodStatsForLastThreeMonth - Monthly payment method usage stats.
 * Each object contains:
 *   @property {string} month - Month in "Mon YYYY" format.
 *   @property {number} IN_APP - Count of bookings paid via in-app payment.
 *   @property {number} IN_HAND - Count of bookings paid via in-hand payment.
 *
 * @property {Array<object>} bookingStatusStatsForCurrentMonth - Booking status for the current month.
 * Each object contains:
 *   @property {string} status - Booking status (e.g., "Pending", "Completed").
 *   @property {number} count - Number of bookings with that status.
 */
const getBookingActivityStats = async () => {
  try {
    // Initialize Sequelize models from db-connection
    const db = await model.initializeModels();

    // Execute all two stats functions in parallel for better performance
    const [paymentMethodStatsForLastThreeMonth, bookingStatusStatsForCurrentMonth] = await Promise.all([
      admin.getPaymentMethodStatsForLastThreeMonths(db),
      admin.getBookingStatusStatsForCurrentMonth(db)
    ]);

    // Merge all results in single object and return
    return {
      ...paymentMethodStatsForLastThreeMonth,
      ...bookingStatusStatsForCurrentMonth
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching booking activity stats:', error);
    throw error;
  }
};

module.exports = {getBookingActivityStats};