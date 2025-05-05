const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {updateRejectionStatusAPI} = require('../controller/admin/update-rejection-status-api');

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);

  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);

  app.put('/api/admin/handyman/reject/:handyman_id', verifyAdminToken, updateRejectionStatusAPI);
};

module.exports = {adminRoutes};