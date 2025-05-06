const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs');
const {updateRejectionStatusAPIDocs} = require('./docs/update-approve-status-api-docs');
const {getSpecificHandymanDetailsAPIDocs} = require('./docs/get-specific-handyman-details-api-docs');

/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs,
  '/admin/handyman':getHandymanInfoAPIDocs,
  '/admin/handyman/approve/:handyman_id':updateRejectionStatusAPIDocs,
  '/admin/handyman/{handyman_id}':getSpecificHandymanDetailsAPIDocs
};

module.exports = {adminAPIPaths};