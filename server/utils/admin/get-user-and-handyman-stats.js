/**
 * Fetches user statistics for the past 3 months.
 *
 * This function retrieves aggregated monthly user data including:
 * - Verified user count per month
 * - Not verified user count per month
 * - Number of users who became customers (based on paid invoices)
 * 
 * @param {Object} db - The initialized database instance containing Sequelize models.
 * @returns {Promise<Object>} A Promise that resolves to an object containing:
 * @property {Array<Object>} monthlyUserDetails - Array of monthly statistics:
 *    @property {string} month - The month in "Mon YYYY" format (e.g., "May 2025")
 *    @property {number} verifiedUsers - Number of verified users in that month
 *    @property {number} notVerifiedUsers - Number of not verified users in that month
 *    @property {number} customers - Number of users who made paid bookings in that month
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
     * - Count how many are not verified
     * - Group results by month
     * The purpose of jsonb_agg and jsonb_build_object 
     * - Build each month's data as a JSON object with specific fields (e.g., month, counts)
     * - Aggregate all these monthly JSON objects into a single JSON array
     * - This array makes it easy to return structured monthly stats as a single field in the result
      */
    const userStatsDetails = await db.sequelize.query(
      `WITH monthly_users AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', u."createdAt"), 'Mon YYYY') AS month,
          DATE_TRUNC('month', u."createdAt") AS month_start,
          COUNT(*) AS total_users,
          COUNT(*) FILTER (WHERE u.is_verified = true) AS verified_users,
          COUNT(*) FILTER (WHERE u.is_verified = false) AS not_verified_users
        FROM user_info u
        WHERE u."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, month_start
      ),
      monthly_customers AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', i."createdAt"), 'Mon YYYY') AS month,
          COUNT(DISTINCT b.user_id) AS customers
        FROM invoice_details i
        INNER JOIN booking b ON b.booking_id = i.booking_id
        WHERE i.payment_status = 'Paid'
          AND i."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month
      )
      SELECT
        jsonb_agg(
          jsonb_build_object(
            'month', mu.month,
            'verifiedUsers', mu.verified_users,
            'notVerifiedUsers', mu.not_verified_users,
            'customers', COALESCE(mc.customers, 0)
          )
          ORDER BY mu.month_start
        ) AS monthly_user_details
      FROM monthly_users mu
      LEFT JOIN monthly_customers mc ON mu.month = mc.month;
      `,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * userStatsDetails is an array returned from a raw SQL query.
     * It contains a single object with the key 'monthlyUserDetails', which holds an array of monthly user stats
     * that contains user details like verified, notVerified and customer.
     */ 
    const userStats = userStatsDetails[0];

    const userDetails =  {
      'monthlyUserDetails':userStats.monthly_user_details || []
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
 * - Number of handyman who are not verified
 * 
 * @param {Object} db - The initialized database instance containing Sequelize models.
 * @returns {Promise<Object>} A Promise that resolves to an object containing:
 * @property {Array<Object>} monthlyHandymanRegistrations - Array of monthly handyman statistics:
 *    @property {string} month - The month in "Mon YYYY" format (e.g., "May 2025")
 *    @property {number} pendingHandyman - Number of handyman with pending or reviewed status
 *    @property {number} approvedHandyman - Number of approved handyman
 *    @property {number} notVerifiedHandyman - Number of handyman not yet verified
 */
const getTotalHandymanStats = async (db) => {
  try {
    /**
     * Get handyman stats grouped by month for the last 3 months:
     * - TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY'): Formats createdAt as 'Mon YYYY' for display (e.g., "May 2025").
     * - DATE_TRUNC('month', "createdAt"): Gets the first day of the month for sorting purposes.
     * - COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')): Counts pending handyman.
     * - COUNT(*) FILTER (WHERE status = 'Approved'): Counts approved handyman.
     * - COUNT(*) FILTER (WHERE is_verified = false): Counts handyman not verified.
     * - Groups results by month and orders by month_start.
     * The purpose of jsonb_agg and jsonb_build_object 
     * - Build each month's data as a JSON object with specific fields (e.g., month, counts)
     * - Aggregate all these monthly JSON objects into a single JSON array
     * - This array makes it easy to return structured monthly stats as a single field in the result
     */
    const handymanStatsDetails = await db.sequelize.query(
      `WITH monthly_stats AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY') AS month,
          DATE_TRUNC('month', "createdAt") AS month_start,
          COUNT(*) AS total_handyman,
          COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')) AS pending_handyman,
          COUNT(*) FILTER (WHERE status = 'Approved') AS approved_handyman,
          COUNT(*) FILTER (WHERE is_verified = false) AS not_verified_handyman
        FROM handyman_info
        WHERE "createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, month_start
        ORDER BY month_start
      )
      SELECT
        jsonb_agg(
          jsonb_build_object(
            'month', month,
            'pendingHandyman', pending_handyman,
            'approvedHandyman', approved_handyman,
            'notVerifiedHandyman', not_verified_handyman
          )
        ) AS monthly_handyman_details
      FROM monthly_stats;
      `,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    /**
     * handymanStatsDetails is an array returned from a raw SQL query.
     * It contains a single object with the key 'monthlyHandymanDetails', which holds an array of monthly handyman stats
     * that contains pending, approved and notVerified handyman count.
     */ 
    const handymanStats = handymanStatsDetails[0];

    const handymanDetails = {
      'monthlyHandymanDetails':handymanStats.monthly_handyman_details || []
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
 * Grouping is done based on the `handyman_type` field.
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