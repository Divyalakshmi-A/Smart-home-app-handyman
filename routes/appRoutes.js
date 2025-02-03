//common
const {loginAPI} = require('../controller/common/login-api');
const {emailVerificationAPI} = require('../controller/common/email-verification-api');

const routes = (app) => {

  // common APIs

  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);
  // handyman API

}

module.exports = {routes};