const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {updateApproveStatus} = require('../controller/admin/update-approve-status-api');

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);
  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);

  // Update approve status 
  app.patch('/api/admin/handyman/approve/:handyman_id', verifyAdminToken, updateApproveStatus );
};

module.exports = {adminRoutes};