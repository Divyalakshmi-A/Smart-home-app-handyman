// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('./docs/email-verification-api-docs');
const {registerAPIDocs} = require('./docs/register-api-docs');
const {updatePersonalAndAddressInfoAPIDocs} = require('./docs/update-personal-and-address-info-api-docs');
const {updateServiceBookingStatusAPIDocs} = require('./docs/update-service-booking-status-api-docs');
const {getAllServiceRequestDetailsAPIDocs} = require('./docs/get-all-service-request-api-docs');
const {createOrUpdatePortfolioAPIDocs} = require('./docs/create-or-update-portfolio-api-docs');
const {deleteLicenseDetailsAPIDocs} = require('./docs/delete-license-details-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-docs');
const {updatePreferredLocationsAPIDocs} = require('../handyman/docs/update-preferred-locations-api-docs');
const {getAllLanguagesAPIDocs} = require('./docs/get-all-languages-api-docs');


/**
 * Handyman API documents lists
 */
const handymanAPIPaths = {
  '/login':loginAPIDocs,
  '/email-verification':emailVerificationAPIDocs,
  '/register':registerAPIDocs,
  '/handyman-info':updatePersonalAndAddressInfoAPIDocs,
  '/service-booking-status':updateServiceBookingStatusAPIDocs,
  '/handyman/service-request':getAllServiceRequestDetailsAPIDocs,
  '/handyman/portfolio':createOrUpdatePortfolioAPIDocs,
  '/handyman/license/{license_id}':deleteLicenseDetailsAPIDocs,
  '/handyman/info':getHandymanInfoAPIDocs,
  '/handyman/preferred-locations':updatePreferredLocationsAPIDocs,
  '/languages':getAllLanguagesAPIDocs
};

module.exports = {
  handymanAPIPaths
};