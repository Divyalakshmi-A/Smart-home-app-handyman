const model = require('../../models/db-connection');

/**
 * Fetches user statistics:
 * - Monthly user details over the last 3 months with total - verified, not verified, and customer counts.
 * 
 * @returns {Promise<Object>} An object containing user statistics.
 */
const getTotalUserStats = async () => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Get user stats grouped by month for the last 3 months:
     * - TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY'): Formats createdAt as 'Mon YYYY' for display (e.g., "May 2025").
     * - DATE_TRUNC('month', "createdAt"): Gets the first day of the month for sorting purposes.
     * - This combination gives the start of the month exactly 3 months ago, used to filter records created in the last 3 full months.
      - Format createdAt as 'Mon YYYY' for display (e.g., "May 2025")
      - Get first day of the month for sorting
      - Count how many are verified
      - Count how many are not verified
      - Group results by month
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

    const userStats = userStatsDetails[0];

    const userDetails =  {
      'totalNumberOfUsers':{
        'monthlyUserDetails':userStats.monthly_user_details || []
      }
    };

    return userDetails;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching user stats:', error);
    throw error;
  }
};

/**
 * Fetches handyman statistics:
 * - Monthly handyman details over the last 3 months with counts of total - pending, approved, and not verified handyman.
 * 
 * @returns {Promise<Object>} An object containing handyman statistics.
 */
const getTotalHandymanStats = async () => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Get handyman stats grouped by month for the last 3 months:
     * - TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY'): Formats createdAt as 'Mon YYYY' for display (e.g., "May 2025").
     * - DATE_TRUNC('month', "createdAt"): Gets the first day of the month for sorting purposes.
     * - COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')): Counts pending handyman.
     * - COUNT(*) FILTER (WHERE status = 'Approved'): Counts approved handyman.
     * - COUNT(*) FILTER (WHERE is_verified = false): Counts handyman not verified.
     * - Groups results by month and orders by month_start.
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

    const handymanStats = handymanStatsDetails[0];

    const handymanDetails = {
      'totalNumberOfHandyman':{
        'monthlyHandymanDetails':handymanStats.monthly_handyman_details || []
      }
    };

    return handymanDetails;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman stats:', error);
    throw error;
  }
};

/**
 * Fetches the number of approved handyman based on their type (`Individual` or `Business`).
 * Only active and approved handyman are counted.
 * 
 * @returns {Promise<Object>} An object with count of approved handyman grouped by type.
 */
const getApprovedHandymanTypeStats = async () => {
  try {
  // Initialize db models.
    const db = await model.initializeModels();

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

    for (const handymanType of approvedHandymanDetails) {
      if (handymanType.type === 'Individual') {
        typeStats.individual = parseInt(handymanType.count);
      } else if (handymanType.type === 'Business') {
        typeStats.business = parseInt(handymanType.count);
      }
    }

    return {'approvedHandymanByType':typeStats};
  } catch (err){
    // eslint-disable-next-line no-console
    console.error('Error fetching approved handyman type stats:', err);
    throw err;
  }
};

module.exports = {getTotalUserStats, getTotalHandymanStats, getApprovedHandymanTypeStats};