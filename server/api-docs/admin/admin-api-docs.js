const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs'); 
const {updateRejectionStatusAPIDocs} = require('./docs/update-rejection-status-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs');
const {updateApproveStatusAPIDocs} = require('./docs/update-approve-status-api-docs');
const {getSpecificHandymanDetailsAPIDocs} = require('./docs/get-specific-handyman-details-api-docs');

/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs,
  '/admin/handyman':getHandymanInfoAPIDocs,
  '/admin/handyman/reject/{handyman_id}':updateRejectionStatusAPIDocs,
  '/admin/handyman/approve/{handyman_id}':updateApproveStatusAPIDocs,
  '/admin/handyman/{handyman_id}':getSpecificHandymanDetailsAPIDocs
};

module.exports = {adminAPIPaths};