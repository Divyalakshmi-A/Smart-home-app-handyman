/**
 * Fetches user statistics for the past 3 months.
 *
 * This function retrieves aggregated monthly user data including:
 * - Verified user count per month
 * - Unverified user count per month
 * - Number of users who became customers (based on paid invoices)
 * 
 * @param {Object} db - The initialized database instance containing Sequelize models.
 * @returns {Promise<Object>} A Promise that resolves to an object containing:
 * @property {Array<Object>} userStatsForLastThreeMonth - Array of last three month user statistics:
 *    @property {string} month - The month in "Mon YYYY" format (e.g., "May 2025")
 *    @property {number} verifiedUsers - Number of verified users in that month
 *    @property {number} unverifiedUsers - Number of unverified users in that month
 *    @property {number} customers - Number of users who made paid bookings in that month or ordered any products.
 */
const getTotalUserStats = async (db) => {
  try {
    /**
     * Get user stats grouped by month for the last 3 months:
     * - TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY'): Formats createdAt as 'Mon YYYY' for display (e.g., "May 2025").
     * - DATE_TRUNC('month', "createdAt"): Gets the first day of the month for sorting purposes.
     * - This combination gives the start of the month exactly 3 months ago, used to filter records created in the last 3 full months.
     * - Format createdAt as 'Mon YYYY' for display (e.g., "May 2025")
     * - Get first day of the month for sorting
     * - Count how many are verified
     * - Count how many are unverified
     * - Group results by month
     * The purpose of jsonb_agg and jsonb_build_object 
     * - Build each month's data as a JSON object with specific fields (e.g., month, counts)
     * - Aggregate all these monthly JSON objects into a single JSON array
     * - This array makes it easy to return structured monthly stats as a single field in the result
     */
    const userStatsDetails = await db.sequelize.query(
      `WITH user_verification_stats_for_last_three_months AS (
      SELECT
        TO_CHAR(DATE_TRUNC('month', u."createdAt"), 'Mon YYYY') AS month,
        DATE_TRUNC('month', u."createdAt") AS month_start,
        COUNT(*) AS total_users,
        COUNT(*) FILTER (WHERE u.is_verified = true) AS verified_users,
        COUNT(*) FILTER (WHERE u.is_verified = false) AS un_verified_users
      FROM user_info u
      WHERE u."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
      GROUP BY month, month_start
    ),
    customer_payments AS (
      SELECT
        ui.user_id,
        DATE_TRUNC('month', inv."createdAt") AS paid_month
      FROM user_info ui
      JOIN booking b ON b.user_id = ui.user_id
      JOIN invoice_details inv ON inv.booking_id = b.booking_id
      WHERE inv.payment_status = 'Paid'
      UNION
      SELECT
        chk.user_id,
        DATE_TRUNC('month', chk."createdAt") AS paid_month
      FROM checkout_details chk
      WHERE chk.payment_status = 'Paid'
    ),
    customer_stats_for_last_three_months AS (
      SELECT
        TO_CHAR(p.paid_month, 'Mon YYYY') AS month,
        p.paid_month AS month_start,
        COUNT(DISTINCT p.user_id) AS customers
      FROM customer_payments p
      WHERE p.paid_month >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
      GROUP BY month, month_start
    )
    SELECT
      jsonb_agg(
        jsonb_build_object(
          'month', v.month,
          'verifiedUsers', v.verified_users,
          'unverifiedUsers', v.un_verified_users,
          'customers', COALESCE(c.customers, 0)
        )
        ORDER BY v.month_start
      ) AS user_details_for_last_three_months
    FROM user_verification_stats_for_last_three_months v
    LEFT JOIN customer_stats_for_last_three_months c ON v.month = c.month;`,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * userStatsDetails is an array returned from a raw SQL query.
     * It contains a single object with the key 'userStatsForLastThreeMonth', which holds an array of monthly user stats
     * that contains user details like verified, unverified and customer.
     */ 
    const userStats = userStatsDetails[0];

    const userDetails =  {
      'userStatsForLastThreeMonth':userStats.user_details_for_last_three_months || []
    };

    return userDetails;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching user stats:', error);
    throw error;
  }
};

/**
 * Fetches handyman statistics for the past 3 months.
 *
 * This function retrieves aggregated monthly handyman data, including:
 * - Number of handyman with status "Pending" or "Reviewed"
 * - Number of handyman with status "Approved"
 * - Number of handyman who are unverified
 * 
 * @param {Object} db - The initialized database instance containing Sequelize models.
 * @returns {Promise<Object>} A Promise that resolves to an object containing:
 * @property {Array<Object>} handymanStatsForLastThreeMonth - Array of last three month handyman statistics:
 *    @property {string} month - The month in "Mon YYYY" format (e.g., "May 2025")
 *    @property {number} pendingHandyman - Number of handyman with pending or reviewed status
 *    @property {number} approvedHandyman - Number of approved handyman
 *    @property {number} unverifiedHandyman - Number of unverified handyman
 */
const getTotalHandymanStats = async (db) => {
  try {
    /**
     * Get handyman stats grouped by month for the last 3 months:
     * - TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY'): Formats createdAt as 'Mon YYYY' for display (e.g., "May 2025").
     * - DATE_TRUNC('month', "createdAt"): Gets the first day of the month for sorting purposes.
     * - COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')): Counts pending handyman.
     * - COUNT(*) FILTER (WHERE status = 'Approved'): Counts approved handyman.
     * - COUNT(*) FILTER (WHERE is_verified = false): Counts unverified handyman.
     * - Groups results by month and orders by month_start.
     * The purpose of jsonb_agg and jsonb_build_object 
     * - Build each month's data as a JSON object with specific fields (e.g., month, counts)
     * - Aggregate all these monthly JSON objects into a single JSON array
     * - This array makes it easy to return structured monthly stats as a single field in the result
     */
    const handymanStatsDetails = await db.sequelize.query(
      `WITH handyman_status_stats_for_last_three_months AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY') AS month,
          DATE_TRUNC('month', "createdAt") AS month_start,
          COUNT(*) AS total_handyman,
          COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')) AS pending_handyman,
          COUNT(*) FILTER (WHERE status = 'Approved') AS approved_handyman,
          COUNT(*) FILTER (WHERE is_verified = false) AS un_verified_handyman
        FROM handyman_info
        WHERE "createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, month_start
        ORDER BY month_start
      )
      SELECT
        jsonb_agg(
          jsonb_build_object(
            'month', stats.month,
            'pendingHandyman', stats.pending_handyman,
            'approvedHandyman', stats.approved_handyman,
            'unverifiedHandyman', stats.un_verified_handyman
          )
          ORDER BY stats.month_start
        ) AS handyman_details_for_last_three_months
      FROM handyman_status_stats_for_last_three_months stats;
      `,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * handymanStatsDetails is an array returned from a raw SQL query.
     * It contains a single object with the key 'handymanStatsForLastThreeMonth', which holds an array of monthly handyman stats
     * that contains pending, approved and unverified handyman count.
     */ 
    const handymanStats = handymanStatsDetails[0];

    const handymanDetails = {
      'handymanStatsForLastThreeMonth':handymanStats.handyman_details_for_last_three_months || []
    };

    return handymanDetails;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman stats:', error);
    throw error;
  }
};

/**
 * Fetches the number of approved handyman grouped by their type (`Individual` or `Business`).
 *
 * Only includes handyman who are both approved (`status = 'Approved'`) and active (`is_active = true`).
 * Grouping is done based on the `type` field in handyman_info.
 *
 * @param {Object} db - The initialized database instance containing Sequelize models.
 * @returns {Promise<Object>} A Promise that resolves to an object containing:
 * @property {number} individualHandyman - Count of approved individual handyman
 * @property {number} businessHandyman - Count of approved business handyman
 */
const getApprovedHandymanTypeStats = async (db) => {
  try {
    /**
     * Count the number of approved and active handyman grouped by their type (Individual or Business).
     *
     * - Filters only handyman where:
     *   - status is 'Approved'
     *   - is_active is true
     * - Groups the result by the `type` field.
     * - Returns each type with its corresponding count.
     */
    const approvedHandymanDetails = await db.sequelize.query(
      `-- Count approved and active handyman grouped by type
      SELECT
        type,
        COUNT(*) AS count
      FROM handyman_info
      WHERE status = 'Approved' AND is_active=true
      GROUP BY type;`,
    
      {'type':db.Sequelize.QueryTypes.SELECT, 'raw':true}
    );

    // Initialize with default counts.
    const typeStats = {
      'individual':0,
      'business':0
    };

    /**
     * Loop through each handyman type from the query result.
     * - If type is 'Individual', assign the count to `typeStats.individual`.
     * - If type is 'Business', assign the count to `typeStats.business`.
     * - Converts count from string to integer using `parseInt`.
     */
    for (const handymanType of approvedHandymanDetails) {
      if (handymanType.type === 'Individual') 
        typeStats.individual = parseInt(handymanType.count);
      else if (handymanType.type === 'Business') 
        typeStats.business = parseInt(handymanType.count);
    }

    return {'approvedHandymanByType':typeStats};
  } catch (err){
    // eslint-disable-next-line no-console
    console.error('Error fetching approved handyman type stats:', err);
    throw err;
  }
};

module.exports = {getTotalUserStats, getTotalHandymanStats, getApprovedHandymanTypeStats};