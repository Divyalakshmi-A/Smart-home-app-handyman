const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {updateRejectionStatusAPI} = require('../controller/admin/update-rejection-status-api');
const {updateApproveStatus} = require('../controller/admin/update-approve-status-api');
const {getSpecificHandymanDetailsAPI} = require('../controller/admin/get-specific-handyman-details-api'); 
const {createReviewComment} = require('../controller/admin/create-review-comment-api');
const {getAllLicenseDetailsAPI} = require('../controller/admin/get-all-license-details-api');
const {createServiceCategoryAPI} = require('../controller/admin/create-service-category-api');
const {getAllCertificateDetailsAPI} = require('../controller/admin/get-all-certificate-details-api');
const {updateServiceCategoryAPI} = require('../controller/admin/update-service-category-api');
const {getBookingActivityStatsAPI} = require('../controller/admin/get-booking-activity-stats-api');
const {getUserAndHandymanStatsAPI} = require('../controller/admin/get-user-and-handyman-stats-api');

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));
  
  // Login API
  app.post('/api/admin/login', adminLoginAPI);

  // Get Handyman Info API
  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);

  // Get All License Details API
  app.get('/api/admin/handyman/licenses', verifyAdminToken, getAllLicenseDetailsAPI);

  // API to create a review comment
  app.post('/api/admin/handyman/review/:handyman_id', verifyAdminToken, createReviewComment);

  // Update approve status 
  app.put('/api/admin/handyman/approve/:handyman_id', verifyAdminToken, updateApproveStatus );
  
  // Update Rejection status API
  app.patch('/api/admin/handyman/reject/:handyman_id', verifyAdminToken, updateRejectionStatusAPI);

  // Get All Certificate Details API
  app.get('/api/admin/handyman/certificates', verifyAdminToken, getAllCertificateDetailsAPI);

  // Get Specific Handyman Details API <----> NOTE : Make sure this route should be last <---->
  app.get('/api/admin/handyman/:handyman_id', verifyAdminToken, getSpecificHandymanDetailsAPI);

  // Create Service Category API
  app.post('/api/admin/service-category', verifyAdminToken, createServiceCategoryAPI);

  // Update Service Category API
  app.patch('/api/admin/service-category/:category_id', verifyAdminToken, updateServiceCategoryAPI);

  // Get booking activity stats API
  app.get('/api/admin/dashboard/booking-activity-stats', verifyAdminToken, getBookingActivityStatsAPI);
  
  // Get User and Handyman Stats API
  app.get('/api/admin/dashboard/user-handyman-stats', verifyAdminToken, getUserAndHandymanStatsAPI);

};

module.exports = {adminRoutes};