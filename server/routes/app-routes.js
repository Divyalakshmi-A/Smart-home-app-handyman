// common
const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {getLanguageAPI} = require('../controller/common/get-language-api');
const {getServiceCategoryAPI} = require('../controller/common/get-service-category-api');
const {getIdentityTypeAPI} = require('../controller/common/get-identity-type-api');

const routes = (app) => {

  // ----> Common APIs
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // Get Language API
  app.get('/api/language', getLanguageAPI);

  // Get Service Category API
  app.get('/api/service-category', getServiceCategoryAPI);

  // Get Identity Type API
  app.get('/api/identity-type', getIdentityTypeAPI);

  // ----> Handyman APIs

  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // ----> Admin APIs
};

module.exports = {routes};