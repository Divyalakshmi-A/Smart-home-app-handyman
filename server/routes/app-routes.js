// common
const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {getServiceCategoryAPI} = require('../controller/common/get-service-category-api');
const {getIdentityTypeAPI} = require('../controller/common/get-identity-type-api');
const {updatePersonalInfoAPI} = require('../controller/handyman/update-personal-info-api');
const {verifyToken} = require('../middleware/verify-token');

const routes = (app) => {

  // ----> Common APIs
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // Get Service Category API
  app.get('/api/service-category', getServiceCategoryAPI);

  // Get Identity Type API
  app.get('/api/identity-type', getIdentityTypeAPI);

  // ----> Handyman APIs

  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // Update handyman personal info
  app.put('/api/handyman/info', verifyToken, updatePersonalInfoAPI);

  // ----> Admin APIs
};

module.exports = {routes};