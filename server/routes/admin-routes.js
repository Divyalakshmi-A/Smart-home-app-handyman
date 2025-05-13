const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {updateRejectionStatusAPI} = require('../controller/admin/update-rejection-status-api');
const {updateApproveStatus} = require('../controller/admin/update-approve-status-api');
const {getSpecificHandymanDetailsAPI} = require('../controller/admin/get-specific-handyman-details-api'); 
const {createReviewComment} = require('../controller/admin/create-review-comment-api');
<<<<<<< HEAD
const {getAllLicensesDetailsAPI} = require('../controller/admin/get-all-licenses-details-api');
=======
const {getAllCertificateDetailsAPI} = require('../controller/admin/get-all-certificate-details-api');

>>>>>>> 7ff41f5816f2370a97669643ded84584c843cc6f
const adminRoutes = (app) => {

  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));
  
  // Login API
  app.post('/api/admin/login', adminLoginAPI);

  // Get Handyman Info API
  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);

  // Get All Licenses Details API
  app.get('/api/admin/handyman/licenses', verifyAdminToken, getAllLicensesDetailsAPI);

  // API to create a review comment
  app.post('/api/admin/handyman/review/:handyman_id', verifyAdminToken, createReviewComment);

  // Update approve status 
  app.put('/api/admin/handyman/approve/:handyman_id', verifyAdminToken, updateApproveStatus );
  
  // Update Rejection status API
  app.patch('/api/admin/handyman/reject/:handyman_id', verifyAdminToken, updateRejectionStatusAPI);

<<<<<<< HEAD
  // Get Specific Handyman Details API <----> NOTE : Make sure this route should be last <---->
=======
  // Get All Certificate Details API
  app.get('/api/admin/handyman/certificates', verifyAdminToken, getAllCertificateDetailsAPI);

  // Get Specific Handyman Details API
>>>>>>> 7ff41f5816f2370a97669643ded84584c843cc6f
  app.get('/api/admin/handyman/:handyman_id', verifyAdminToken, getSpecificHandymanDetailsAPI);

};

module.exports = {adminRoutes};