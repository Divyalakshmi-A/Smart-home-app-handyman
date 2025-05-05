const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs'); 
const {updateRejectionStatusAPIDocs} = require('./docs/update-rejection-status-api-docs');
/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs,
  '/admin/handyman':getHandymanInfoAPIDocs,
  '/admin/handyman/reject/{handyman_id}':updateRejectionStatusAPIDocs
};

module.exports = {adminAPIPaths};