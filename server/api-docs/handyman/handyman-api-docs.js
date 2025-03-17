// Import necessary functions
const {loginAPIDocs} = require('./docs/login-api-docs');
const {emailVerificationAPIDocs} = require('./docs/email-verification-api-docs');
const {registerAPIDocs} = require('./docs/register-api-docs');
const {updatePersonalAndAddressInfoAPIDocs} = require('./docs/update-personal-and-address-info-api-docs');
const {updateServiceBookingStatusAPIDocs} = require('./docs/update-service-booking-status-api-docs');
const {getAllServiceRequestDetailsAPIDocs} = require('./docs/get-all-service-request-api-docs');
const {createOrUpdatePortfolioAPIDocs} = require('./docs/create-or-update-portfolio-api-docs');
const {deleteInsuranceDetailsAPIDocs} = require('./docs/delete-insurance-details-api-docs');
const {deletePortfolioAPIDocs} = require('./docs/delete-portfolio-api-docs');
const {getAllCustomerReviewsAPIDocs} = require('./docs/get-all-customer-reviews-api-docs');
const {deleteLicenseDetailsAPIDocs} = require('./docs/delete-license-details-api-docs');
const {getHandymanInfoAPIDocs} = require('./docs/get-handyman-info-docs');
const {updatePreferredLocationsAPIDocs} = require('../handyman/docs/update-preferred-locations-api-docs');
const {updateIdProofDetailsAPIDocs} = require('../handyman/docs/update-id-proof-details-api-docs');
const {updateServiceDetailsAPIDocs} = require('./docs/update-service-details-api-docs');
const {createOrUpdateBaseChargeAPIDocs} = require('../handyman/docs/create-or-update-base-charges-api-docs');
const {createOrDeleteLanguageAPIDocs} = require('../handyman/docs/create-or-delete-language-api-docs');
const {deleteCertificateAPIDocs} = require('../handyman/docs/delete-certificate-api-docs');
const {createOrUpdateLicenseDetailsAPIDocs} = require('./docs/create-or-update-license-details-api-docs');
<<<<<<< HEAD
const {createOrUpdateAvailabilityAPIDocs} = require('../handyman/docs/create-or-update-availability-api-docs');
=======
const {upsertCertificateDetailsAPIDocs} = require('./docs/upsert-certificate-details-api-docs');

>>>>>>> ae62d606e30ecce57c055a58d6e71a3c332a80f5
const {storeCreditCardAPIDocs} = require('../handyman/docs/store-credit-card-details-api-docs');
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
  '/handyman/portfolio/{portfolio_id}':deletePortfolioAPIDocs,
  '/handyman/insurance/{insurance_id}':deleteInsuranceDetailsAPIDocs,
  '/handyman/customer-reviews':getAllCustomerReviewsAPIDocs,
  '/handyman/license/{license_id}':deleteLicenseDetailsAPIDocs,
  '/handyman/info':getHandymanInfoAPIDocs,
  '/handyman/preferred-locations':updatePreferredLocationsAPIDocs,
  '/handyman/base-charges':createOrUpdateBaseChargeAPIDocs,
  '/handyman/Languages':createOrDeleteLanguageAPIDocs,
  '/handyman/services':updateServiceDetailsAPIDocs,
  '/handyman/certificate/{certificate_id}':deleteCertificateAPIDocs,
  '/handyman/identity-proof/{identity_id}':updateIdProofDetailsAPIDocs,
  '/handyman/license':createOrUpdateLicenseDetailsAPIDocs,
<<<<<<< HEAD
  '/handyman/availability':createOrUpdateAvailabilityAPIDocs,
=======
  '/handyman/certificate':upsertCertificateDetailsAPIDocs,
>>>>>>> ae62d606e30ecce57c055a58d6e71a3c332a80f5
  '/handyman/credit-card':storeCreditCardAPIDocs

};

module.exports = {
  handymanAPIPaths
};