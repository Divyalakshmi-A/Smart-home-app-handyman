const {adminLoginAPI} = require('../controller/admin/admin-login-api');
const {getHandymanInfoAPI} = require('../controller/admin/get-handyman-info-api');
const {verifyAdminToken} = require('../middleware/verify-admin-token');
const {createReviewComment} = require('../controller/handyman/create-review-comment-api');


const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));

  app.post('/api/admin/login', adminLoginAPI);
  app.get('/api/admin/handyman', verifyAdminToken, getHandymanInfoAPI);
  app.post('/api/handyman/review/:handyman_id', verifyAdminToken, createReviewComment);
};

module.exports = {adminRoutes};