// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('./docs/email-verification-api-docs');
const {registerAPIDocs} = require('./docs/register-api-docs');
const {updatePersonalAndAddressInfoAPIDocs} = require('./docs/update-personal-and-address-info-api-docs');
const {updateServiceBookingStatusAPIDocs} = require('./docs/update-service-booking-status-api-docs');
const {getAllServiceRequestDetailsAPIDocs} = require('./docs/get-all-service-request-api-docs');
const {createOrUpdatePortfolioAPIDocs} = require('./docs/create-or-update-portfolio-api-docs');
<<<<<<< HEAD
const {deleteCertificateAPIDocs} = require('./docs/delete-certificate-api-docs');
=======
const {getAllCustomerReviewsAPIDocs} = require('./docs/get-all-customer-reviews-api-docs');
const {deleteLicenseDetailsAPIDocs} = require('./docs/delete-license-details-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-docs');
const {updatePreferredLocationsAPIDocs} = require('../handyman/docs/update-preferred-locations-api-docs');
>>>>>>> 67b46574f57de2ce9e473ad7fb5ac47fc31a47fa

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
<<<<<<< HEAD
  '/handyman/certificate/:certificate_id':deleteCertificateAPIDocs
=======
  '/handyman/customer-reviews':getAllCustomerReviewsAPIDocs,
  '/handyman/license/{license_id}':deleteLicenseDetailsAPIDocs,
  '/handyman/info':getHandymanInfoAPIDocs,
  '/handyman/preferred-locations':updatePreferredLocationsAPIDocs
 
>>>>>>> 67b46574f57de2ce9e473ad7fb5ac47fc31a47fa
};

module.exports = {
  handymanAPIPaths
};