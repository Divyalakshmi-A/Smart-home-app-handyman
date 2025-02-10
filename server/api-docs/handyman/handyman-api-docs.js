// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('./docs/email-verification-api-docs');
const {registerAPIDocs} = require('./docs/register-api-docs');
/**
 * Handyman API documents lists
 */
const handymanAPIPaths = {
  '/login':loginAPIDocs,
  '/email-verification':emailVerificationAPIDocs,
  '/register':registerAPIDocs
};

module.exports = {
  handymanAPIPaths
};