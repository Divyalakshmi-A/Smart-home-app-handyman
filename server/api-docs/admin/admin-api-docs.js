const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs
};

module.exports = {adminAPIPaths};