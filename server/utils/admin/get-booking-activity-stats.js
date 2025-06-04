/**
 * Fetches payment method statistics for the last 3 months.
 *
 * This function returns the count of each payment method ('IN_APP', 'IN_HAND')
 * per month (for the last three months), including months or methods with zero counts.
 *
 * @param {Object} db - The Sequelize database instance.
 * @returns {Promise<Object>} An object containing:
 * @property {Array<Object>} paymentMethodStatsForLastThreeMonth - Array of monthly stats:
 *    @property {string} month - The month label in "Mon YYYY" format
 *    @property {number} IN_APP - Count of IN_APP payments
 *    @property {number} IN_HAND - Count of IN_HAND payments
 */
const getPaymentMethodStatsForLastThreeMonths = async (db) => {
  try {
    /**
     * Get payment method stats for the last 3 months:
     * 
     * - Uses generate_series(0, 2) to create 3 rows (0, 1, 2) representing the last 3 months.
     * - For each row:
     *   - DATE_TRUNC('month', CURRENT_DATE) - (i * INTERVAL '1 month') calculates the start of each month.
     *   - TO_CHAR(...) converts the date into 'Mon YYYY' format (e.g., "May 2025") for display.
     *
     * - Defines supported payment methods using unnest(ARRAY['IN_APP', 'IN_HAND']).
     * 
     * - Filters only 'Paid' invoices from the last 3 months using:
     *   - i."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
     *
     * - Groups by month and payment method to count how many payments were made by each method per month.
     *
     * - COALESCE is used to return 0 when no data is found for a given month.
     *   Ensures all months show both payment_methods with at least a zero count.
     *
     * - Finally, jsonb_object_agg builds a map of payment_method to count for each month.
     */
    const paymentMethodStatsForLastThreeMonths = await db.sequelize.query(
      ` WITH payment_method_stats_for_last_three_months AS (
      SELECT 
        TO_CHAR(DATE_TRUNC('month', CURRENT_DATE) - (i * INTERVAL '1 month'), 'Mon YYYY') AS month_label,
        DATE_TRUNC('month', CURRENT_DATE) - (i * INTERVAL '1 month') AS month_start
      FROM generate_series(0, 2) AS t(i)
    ),
    payment_methods AS (
      SELECT unnest(ARRAY['IN_APP', 'IN_HAND']) AS payment_method
    ),
    payment_counts AS (
      SELECT
        TO_CHAR(DATE_TRUNC('month', i."createdAt"), 'Mon YYYY') AS month,
        pd.payment_method::text AS payment_method,
        COUNT(*) AS count
      FROM booking b
      JOIN invoice_details i ON b.booking_id = i.booking_id
      JOIN payment_details pd ON pd.invoice_id = i.invoice_id
      WHERE i."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        AND i.payment_status = 'Paid'
      GROUP BY month, pd.payment_method::text
    ),
    last_three_month_payment_method_stats AS (
      SELECT
        ltm.month_label AS month,
        pm.payment_method,
        COALESCE(pc.count, 0) AS count
      FROM payment_method_stats_for_last_three_months ltm
      CROSS JOIN payment_methods pm
      LEFT JOIN payment_counts pc 
        ON pc.month = ltm.month_label AND pc.payment_method = pm.payment_method)
    SELECT 
      month,
      jsonb_object_agg(payment_method, count) AS payment_method
    FROM last_three_month_payment_method_stats
    GROUP BY month`,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * Transform the raw query result into a structured format:
     * - Each item in the array represents a month.
     * - `month` is the label (e.g., "May 2025").
     * - Spread `payment_method` object to include counts for each method (e.g., IN_APP, IN_HAND).
     * - Final structure per item: { month: 'May 2025', IN_APP: 5, IN_HAND: 2 }
     */
    const paymentMethodActivityStats = paymentMethodStatsForLastThreeMonths.map(paymentMethodStats => ({
      'month':paymentMethodStats.month,
      ...paymentMethodStats.payment_method
    }));

    return {'paymentMethodStatsForLastThreeMonth':paymentMethodActivityStats};
  } catch (err){
    // eslint-disable-next-line no-console
    console.error('Error fetching payment method stats for last three months:', err);
    throw err;
  }
};

/**
 * Fetches booking status counts for the current month.
 *
 * @param {Object} db - The Sequelize database instance.
 * @returns {Promise<Object>} An object containing:
 * @property {Array<Object>} bookingStatusStatsForCurrentMonth - Array of booking status counts:
 *    @property {string} status - Booking status (e.g., "Pending", "Completed")
 *    @property {number} count - Number of bookings in that status
 */
const getBookingStatusStatsForCurrentMonth = async (db) => {
  try {
    /**
     * Get booking status stats for the current month:
     * 
     * Filters bookings where the "createdAt" date falls within the current month using:
     *  - DATE_TRUNC('month', "createdAt") = DATE_TRUNC('month', CURRENT_DATE)
     *  - Groups results by booking_status and counts how many bookings exist for each status.
     * This gives a summary of how many bookings are in each status like 'Pending', 'Accepted', etc., for the current month.
     */
    const bookingStatusStatsForCurrentMonth = await db.sequelize.query(
      `SELECT
      booking_status,
      COUNT(*) AS count
    FROM booking
    WHERE DATE_TRUNC('month', "createdAt") = DATE_TRUNC('month', CURRENT_DATE)
    GROUP BY booking_status;`,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * Transform the raw query result into a simplified format:
     * - Each item represents a booking status (e.g., 'Pending', 'Completed').
     * - `status` holds the booking status value.
     * - `count` is the number of bookings with that status, parsed as an integer.
     * - Final structure per item: { status: 'Pending', count: 10 }
     */
    const bookingStatusStats = bookingStatusStatsForCurrentMonth.map(bookingStatusStats => ({
      'status':bookingStatusStats.booking_status,
      'count':parseInt(bookingStatusStats.count)
    }));
    
    return {'bookingStatusStatsForCurrentMonth':bookingStatusStats};
  } catch (err){
    // eslint-disable-next-line no-console
    console.error('Error fetching booking status stats for current month:', err);
    throw err;
  }
};

module.exports = {getPaymentMethodStatsForLastThreeMonths, getBookingStatusStatsForCurrentMonth};