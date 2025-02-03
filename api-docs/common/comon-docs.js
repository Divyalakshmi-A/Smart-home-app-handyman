// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('../common/docs/email-verification-api-docs');

/**
 * Common API documents lists
 */
const commonAPIPaths = {
  '/login':loginAPIDocs,
  '/email-verification':emailVerificationAPIDocs
};

module.exports = {
  commonAPIPaths
};