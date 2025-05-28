const model = require('../../models/db-connection');

/**
 * Fetches statistics related to users including total count, verified/unverified users,
 * number of customers based on paid invoices, and monthly registration trends.
 * 
 * @returns {Promise<Object>} An object containing user statistics.
 */
const getTotalUserStats = async () => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Query to get the totalNoOfUsers, verifiedUsers, notVerifiedUser, and also get the last three months registered user count and month for label.
     * DATE_TRUNC('month', CURRENT_DATE): Truncates the current date to the first day of the current month.
     * INTERVAL '3 months': Subtracts 3 calendar months from the current month start date.
     * This combination gives the start of the month exactly 3 months ago, used to filter records created in the last 3 full months.
     */
    const userStatsDetails = await db.sequelize.query(
      `
      -- Count total, verified, and not verified users
      WITH user_counts AS (
        SELECT
          COUNT(*) AS total_users,
          COUNT(*) FILTER (WHERE is_verified = true) AS verified_users,
          COUNT(*) FILTER (WHERE is_verified = false) AS not_verified_users
        FROM user_info
      ),

      -- Get number of user registrations over the past 3 months grouped by month
      monthly_registrations AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Month') AS month,
          DATE_TRUNC('month', "createdAt") AS month_start,
          COUNT(*) AS count
        FROM user_info  
        WHERE "createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, month_start
        ORDER BY month_start
      ),

       -- Count distinct users who have at least one paid invoice
      customers AS (
        SELECT COUNT(DISTINCT b.user_id) AS customer_count
        FROM invoice_details i
        JOIN booking b ON b.booking_id = i.booking_id
        WHERE i.payment_status = 'Paid'
      )

       -- Combine results into a single JSON response
      SELECT
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'month', TRIM(month),
              'count', count
            )
          )
          FROM monthly_registrations
        ), '[]'::jsonb) AS monthly_registrations,

        COALESCE((
          SELECT jsonb_build_object(
            'total_users', total_users,
            'verified_users', verified_users,
            'not_verified_users', not_verified_users
          )
          FROM user_counts
        ), '{}'::jsonb) AS user_verification_stats,

        COALESCE((
          SELECT customer_count FROM customers
        ), 0) AS customers;
      `,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );
    
    const userStats = userStatsDetails[0];

    // Wrap the userDetails into the object
    const userDetails = {
      'totalNumberOfUsers':{
        'monthlyUserRegistrations':userStats.monthly_registrations || [],
        'totalUsers':userStats.user_verification_stats?.total_users || 0,
        'verifiedUsers':userStats.user_verification_stats?.verified_users || 0,
        'notVerifiedUsers':userStats.user_verification_stats?.not_verified_users || 0,
        'customers':parseInt(userStats.customers) || 0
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
 * Fetches statistics related to handyman including status counts approved, pending
 * and monthly registration for the last 3 months.
 * 
 * @returns {Promise<Object>} An object containing handyman statistics.
 */
const getTotalHandymanStats = async () => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Query to get totalNoOfHandyman,pendingHandymanCount, approvedHandymanCount, notVerifiedHandymanCount and also get the last three months registered handyman count and month for label.
     * DATE_TRUNC('month', CURRENT_DATE): Truncates the current date to the first day of the current month.
     * INTERVAL '3 months': Subtracts 3 calendar months from the current month start date.
     * This combination gives the start of the month exactly 3 months ago, used to filter records created in the last 3 full months.
     */
    const handymanStatsDetails = await db.sequelize.query(
      `
      -- Count total, pending, approved, and verified handyman
      WITH handyman_counts AS (
        SELECT
          COUNT(*) AS total_handyman,
          COUNT(*) FILTER (WHERE status IN ('Pending', 'Reviewed')) AS pending_handyman,
          COUNT(*) FILTER (WHERE status = 'Approved') AS approved_handyman,
          COUNT(*) FILTER (WHERE is_verified = false) AS not_verified_handyman
        FROM handyman_info
      ),

    -- Get number of handyman registrations over the past 3 months grouped by month
      monthly_registrations AS (
        SELECT
          TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Month') AS month,
          DATE_TRUNC('month', "createdAt") AS month_start,
          COUNT(*) AS count
        FROM handyman_info
        WHERE "createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, month_start
        ORDER BY month_start
      )

      -- Combine results into a single JSON response
      SELECT
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'month', TRIM(month),
              'count', count
            )
          )
          FROM monthly_registrations
        ), '[]'::jsonb) AS monthly_registrations,
        COALESCE((
          SELECT jsonb_build_object(
            'total_handyman', total_handyman,
            'pending_handyman', pending_handyman,
            'approved_handyman', approved_handyman,
            'not_verified_handyman', not_verified_handyman
          )
          FROM handyman_counts
        ), '{}'::jsonb) AS handyman_stats;
      `,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    const handymanStats = handymanStatsDetails[0];

    const handymanDetails = {
      'totalNumberOfHandyman':{
        'monthlyHandymanRegistrations':handymanStats.monthly_registrations || [],
        'totalHandyman':handymanStats.handyman_stats?.total_handyman || 0,
        'pendingHandyman':handymanStats.handyman_stats?.pending_handyman || 0,
        'approvedHandyman':handymanStats.handyman_stats?.approved_handyman || 0,
        'notVerifiedHandyman':handymanStats.handyman_stats?.not_verified_handyman || 0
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
 * Fetches the number of approved handymen based on their type (`Individual` or `Business`).
 * Only active and approved handymen are counted.
 * 
 * @returns {Promise<Object>} An object with count of approved handymen grouped by type.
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
