const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {registerAPI} = require('../controller/handyman/register-api');
const {updatePersonalInfoAPI} = require('../controller/handyman/update-personal-info-api');
const {verifyToken} = require('../middleware/verify-token');
const {createOrUpdatePortfolioAPI} = require('../controller/handyman/create-or-update-portfolio-api');

const handymanRoutes = (app) => {
  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // register handyman API
  app.post('/api/register', registerAPI);

  // Update Handyman Personal Info
  app.put('/api/handyman-info', verifyToken, updatePersonalInfoAPI);

  // Create or Update handyman Portfolio.
  app.put('/api/handyman/portfolio', verifyToken, createOrUpdatePortfolioAPI);

};

module.exports = {handymanRoutes};