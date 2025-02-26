const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {registerAPI} = require('../controller/handyman/register-api');
const {updatePersonalAndAddressInfoAPI} = require('../controller/handyman/update-personal-and-address-info-api');
const {verifyToken} = require('../middleware/verify-token');
const {getAllServiceRequestAPI} = require('../controller/handyman/get-all-service-request-api');
const {updatePreferredLocationsAPI} = require('../controller/handyman/update-preferred-locations-api');

const handymanRoutes = (app) => {
  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // register handyman API
  app.post('/api/register', registerAPI);

  // Update Handyman Personal Info
  app.put('/api/handyman-info', verifyToken, updatePersonalAndAddressInfoAPI);

  // Get All service request API
  app.get('/api/handyman/service-request', verifyToken, getAllServiceRequestAPI);

  // Update handyman preferred locations API
  app.put('/api/handyman/preferred-locations', verifyToken, updatePreferredLocationsAPI);

};

module.exports = {handymanRoutes};