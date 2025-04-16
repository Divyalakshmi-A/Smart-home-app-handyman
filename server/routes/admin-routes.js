const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);
  app.get('/api/admin/handyman-info', getHandymanInfoAPI);
};

module.exports = {adminRoutes};