const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {getSpecificHandymanDetailsAPI} = require('../controller/admin/get-specific-handyman-details-api'); 

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);

  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);
  
  // Get Specific Handyman Details API
  app.get('/api/admin/handyman/:handyman_id', verifyAdminToken, getSpecificHandymanDetailsAPI);

};

module.exports = {adminRoutes};