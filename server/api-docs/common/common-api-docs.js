// Import necessary functions
const {getIdentityTypeDetailsAPIDocs} = require('./docs/get-identity-type-api-docs');
const {getServiceCategoryDetailsAPIDocs} = require('./docs/get-service-category-api-docs');
const {getCertificateTypesAPIDocs} = require('../common/docs/get-certificate-types-api-docs');
const {getInsuranceTypesAPIDocs} = require('../common/docs/get-insurance-types-api-docs');
const {getLicenseTypesAPIDocs} = require('../common/docs/get-license-types-api-docs');
const {serveSpaceImageFileAPIDocs} = require('../common/docs/serve-space-image-file-api-docs');
const {getAllLanguagesAPIDocs} = require('../common/docs/get-all-languages-api-docs');
const {getCitiesBasedStatesAPIDocs} = require('../common/docs/get-cities-based-states-api-docs');
const {sendOtpAPIDocs} = require('./docs/send-otp-api-docs');
const {decodeTokenAPI} = require('./docs/decode-token-api-docs');
/**
 * Handyman API documents lists
 */
const commonAPIPaths = {
  '/otp':sendOtpAPIDocs,
  '/service-category':getServiceCategoryDetailsAPIDocs,
  '/identity-type':getIdentityTypeDetailsAPIDocs,
  '/certificate-types':getCertificateTypesAPIDocs,
  '/insurance-types':getInsuranceTypesAPIDocs,
  '/license-types':getLicenseTypesAPIDocs,
  '/space/image':serveSpaceImageFileAPIDocs,
  '/languages':getAllLanguagesAPIDocs,
  '/all-cities':getCitiesBasedStatesAPIDocs,
  '/decode-token':decodeTokenAPI
};

module.exports = {
  commonAPIPaths
};