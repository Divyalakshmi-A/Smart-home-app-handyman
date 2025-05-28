const admin = require('../../utils/admin/get-user-stats');

/**
 * Fetches and combines all user-related statistics:
 * - Total user stats (including monthly registrations and verified counts)
 * - Total handyman stats (including monthly registrations and status breakdowns)
 * - Approved handyman stats grouped by type (Individual or Business)
 *
 * Uses Promise.all to execute all three functions in parallel for performance.
 */
const getUserStats = async () => {
  try {
    // Execute all three stats functions in parallel for better performance
    const [getTotalUserStats, getTotalHandymanStats, getApprovedHandymanTypeStats] = await Promise.all([
      admin.getTotalUserStats(),
      admin.getTotalHandymanStats(),
      admin.getApprovedHandymanTypeStats()
    ]);
    
    // Merge all results in single object and return
    return {
      ...getTotalUserStats,
      ...getTotalHandymanStats,
      ...getApprovedHandymanTypeStats
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching combined user stats:', error);
    throw error;
  }
};

module.exports = {getUserStats};