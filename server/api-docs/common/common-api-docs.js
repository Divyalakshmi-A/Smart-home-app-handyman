// Import necessary functions
const {getLanguageDetailsAPIDocs} = require('./docs/get-language-api-docs');
const {getIdentityTypeDetailsAPIDocs} = require('./docs/get-identity-type-api-docs');
const {getServiceCategoryDetailsAPIDocs} = require('./docs/get-service-category-api-docs');

/**
 * Handyman API documents lists
 */
const commonAPIPaths = {
  '/api/language':getLanguageDetailsAPIDocs,
  '/api/service-category':getServiceCategoryDetailsAPIDocs,
  '/api/identity-type':getIdentityTypeDetailsAPIDocs
  
};

module.exports = {
  commonAPIPaths
};