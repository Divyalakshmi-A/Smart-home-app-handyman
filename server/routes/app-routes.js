// common
const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');

const routes = (app) => {

  // ----> Common APIs
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // ----> Handyman APIs

  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // ----> Admin APIs
};

module.exports = {routes};