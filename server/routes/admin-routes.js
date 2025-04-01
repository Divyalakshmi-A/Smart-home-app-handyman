const {adminLoginAPI} = require('../controller/admin/admin-login-api');

const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);
};

module.exports = {adminRoutes};