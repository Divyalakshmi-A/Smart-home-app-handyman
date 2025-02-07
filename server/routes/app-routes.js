// common
const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {getServiceCategoriesAPI} = require('../controller/common/get-service-categories-api');
const {getIdentityTypesAPI} = require('../controller/common/get-identity-types-api');

const routes = (app) => {

  // ----> Common APIs
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // Get Service Category API
  app.get('/api/service-category', getServiceCategoriesAPI);

  // Get Identity Type API
  app.get('/api/identity-type', getIdentityTypesAPI);

  // ----> Handyman APIs

  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // ----> Admin APIs
};

module.exports = {routes};