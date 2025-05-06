const {adminLoginAPIDocs} = require('./docs/admin-login-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-api-docs'); 
const {createReviewCommentAPIDocs} = require('./docs/create-review-comment-api-docs');
const {getSpecificHandymanDetailsAPIDocs} = require('./docs/get-specific-handyman-details-api-docs');

/**
 * Admin API document lists
 */
const adminAPIPaths = {
  '/admin/login':adminLoginAPIDocs,
  '/admin/handyman':getHandymanInfoAPIDocs,
  '/handyman/review/{handyman_id}':createReviewCommentAPIDocs,
  '/admin/handyman/{handyman_id}':getSpecificHandymanDetailsAPIDocs
};

module.exports = {adminAPIPaths};