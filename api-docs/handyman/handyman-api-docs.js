// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('./docs/email-verification-api-docs');

/**
 * Common API documents lists
 */
const handymanAPIPaths = {
  '/login':loginAPIDocs,
  '/email-verification':emailVerificationAPIDocs
};

module.exports = {
  handymanAPIPaths
};