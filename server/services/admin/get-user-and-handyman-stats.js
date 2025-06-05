const admin = require('../../utils/admin/get-user-and-handyman-stats');
const model = require('../../models/db-connection');

/**
 * Fetches and combines all user and handyman related statistics:
 * Uses Promise.all to execute all three functions in parallel for performance.
 *
 * @returns {Promise<object>} An object containing all combined statistics:
 * @property {Array<object>} userStatsForLastThreeMonth- It contains user verified, unverified and customer stats for the last 3 months.
 * Each object contains:
 * @property {number} verifiedUsers - Number of verified users.
 * @property {number} unverifiedUsers - Number of unverified users.
 * @property {number} customers - Number of users with paid bookings or ordered any products (customers).
 *
 * @property {Array<object>} handymanStatsForLastThreeMonth - It contains handyman is in pending, approved and unverified stats for the last 3 months.
 * Each object contains:
 *   @property {string} month - Month in "Mon YYYY" format.
 *   @property {number} pendingHandyman - Number of pending/reviewed handyman.
 *   @property {number} approvedHandyman - Number of approved handyman.
 *   @property {number} unverifiedHandyman - Number of unverified handyman.
 *
 * @property {object} approvedHandymanByType - Count of approved handyman by type.
 *   @property {number} individual - Count of Individual type handyman.
 *   @property {number} business - Count of Business type handyman.
 */
const getUserAndHandymanStats = async () => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();

    // Execute all three stats functions in parallel for better performance
    const [userStats, handymanStats, approvedHandymanTypeStats] = await Promise.all([
      admin.getTotalUserStats(db),
      admin.getTotalHandymanStats(db),
      admin.getApprovedHandymanTypeStats(db)
    ]);
    
    // Merge all results in single object and return
    return {
      ...userStats,
      ...handymanStats,
      ...approvedHandymanTypeStats
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching user and handyman stats:', error);
    throw error;
  }
};

module.exports = {getUserAndHandymanStats};