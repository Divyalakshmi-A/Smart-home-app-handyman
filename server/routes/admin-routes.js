const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {updateRejectionStatusAPI} = require('../controller/admin/update-rejection-status-api');
const {getSpecificHandymanDetailsAPI} = require('../controller/admin/get-specific-handyman-details-api'); 

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));
  
  // Login API
  app.post('/api/admin/login', adminLoginAPI);

  // Get Handyman Info API
  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);
  
  // Update Rejection status API
  app.patch('/api/admin/handyman/reject/:handyman_id', verifyAdminToken, updateRejectionStatusAPI);
  
  // Get Specific Handyman Details API
  app.get('/api/admin/handyman/:handyman_id', verifyAdminToken, getSpecificHandymanDetailsAPI);

};

module.exports = {adminRoutes};