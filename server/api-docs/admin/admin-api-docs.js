const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs'); 
const {updateRejectionStatusAPIDocs} = require('./docs/update-rejection-status-api-docs');
const {updateApproveStatusAPIDocs} = require('./docs/update-approve-status-api-docs');
const {getSpecificHandymanDetailsAPIDocs} = require('./docs/get-specific-handyman-details-api-docs');
const {createReviewCommentAPIDocs} = require('./docs/create-review-comment-api-docs');
const {getAllLicenseDetailsAPIDocs} = require('./docs/get-all-license-details-api-docs');
const {createServiceCategoryAPIDocs} = require('./docs/create-service-category-api-docs');
const {getAllCertificateDetailsAPIDocs} = require('./docs/get-all-certificate-details-api-docs');
const {updateServiceCategoryAPIDocs} = require('./docs/update-service-category-api-docs');
const {getBookingActivityStatsAPIDocs} = require('./docs/get-booking-activity-api-docs');
const {getUserAndHandymanStatsAPIDocs} = require('./docs/get-user-and-handyman-stats-api-docs');

/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs,
  '/admin/handyman':getHandymanInfoAPIDocs,
  '/admin/handyman/reject/{handyman_id}':updateRejectionStatusAPIDocs,
  '/admin/handyman/review/{handyman_id}':createReviewCommentAPIDocs,
  '/admin/handyman/approve/{handyman_id}':updateApproveStatusAPIDocs,
  '/admin/handyman/{handyman_id}':getSpecificHandymanDetailsAPIDocs,
  '/admin/handyman/licenses':getAllLicenseDetailsAPIDocs,
  '/admin/service-category':createServiceCategoryAPIDocs,
  '/admin/handyman/certificates':getAllCertificateDetailsAPIDocs,
  '/admin/service-category/{category_id}':updateServiceCategoryAPIDocs,
  '/admin/dashboard/booking-activity-stats':getBookingActivityStatsAPIDocs,
  '/admin/dashboard/user-handyman-stats':getUserAndHandymanStatsAPIDocs
};

module.exports = {adminAPIPaths};