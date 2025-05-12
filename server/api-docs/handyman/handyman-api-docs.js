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
const {createOrUpdateAvailabilityAPIDocs} = require('../handyman/docs/create-or-update-availability-api-docs');
const {createOrUpdateInsuranceAPIDocs} = require('./docs/create-or-update-insurance-api-docs');
const {upsertCertificateDetailsAPIDocs} = require('./docs/upsert-certificate-details-api-docs');
const {getSpecificBookingDetailsAPIDocs} = require('../handyman/docs/get-specific-booking-details-api-docs');
const {getSpaceDocumentsAPIDocs} = require('../handyman/docs/get-space-documents-api-docs');  
const {creditCardAPIDocs} = require('./docs/credit-card-api-docs');
const {createSetupIntentsAPIDocs} = require('./docs/create-setup-intents-api-docs');
const {getDashboardDetailsAPIDocs} = require('./docs/get-dashboard-details-api-docs');
const {createInvoiceDetailsAPIDocs}=require('./docs/create-invoice-details-api-docs');
const {createPriceQuoteAPIDocs}=require('./docs/create-price-quote-api-docs');
const {updateNotificationStatusAPIDocs} = require('./docs/update-notification-status-api-docs');
const {getSpecificChatAPIDocs} = require('../handyman/docs/get-specific-chat-api-docs');
const {getAllNotificationsAPIDocs} = require('./docs/get-all-notifictions-api-docs');
const {updateChatStatusToReadAPIDocs} = require('./docs/update-chat-status-to-read-api-docs');
const {logoutAPIDocs} = require('./docs/logout-api-docs');
const {changePasswordAPIDocs}= require('./docs/change-password-api-docs');
const {verifyOtpForPaymentConfirmationAPIDocs} = require('./docs/verify-otp-for-payment-confirmation-api-docs');
const {resubmitReviewForVerificationAPIDocs} = require('./docs/resubmit-review-for-verification-api-docs');
const {updateCreditCardFlagAPIDocs} = require('./docs/update-credit-card-flag-api-docs');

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
  '/handyman/availability':createOrUpdateAvailabilityAPIDocs,
  '/handyman/insurance':createOrUpdateInsuranceAPIDocs,
  '/handyman/certificate':upsertCertificateDetailsAPIDocs,
  '/handyman/bookings/{booking_id}':getSpecificBookingDetailsAPIDocs,
  '/handyman/documents':getSpaceDocumentsAPIDocs,
  '/handyman/stripe/credit-card':creditCardAPIDocs,
  '/handyman/stripe/setup-intents':createSetupIntentsAPIDocs,
  '/handyman/invoice/{booking_id}':createInvoiceDetailsAPIDocs,
  '/handyman/quote/{quote_id}':createPriceQuoteAPIDocs,
  '/handyman/dashboard':getDashboardDetailsAPIDocs,
  '/handyman/notifications/{notification_id}':updateNotificationStatusAPIDocs,
  '/handyman/chat/{booking_id}/{chat_id}':getSpecificChatAPIDocs,
  '/handyman/notifications':getAllNotificationsAPIDocs,
  '/handyman/read-status/{chat_id}':updateChatStatusToReadAPIDocs,
  '/logout':logoutAPIDocs,
  '/handyman/change-password':changePasswordAPIDocs,
  '/handyman/verify-otp/{invoice_id}':verifyOtpForPaymentConfirmationAPIDocs,
  '/handyman/resubmit-review':resubmitReviewForVerificationAPIDocs,
  '/handyman/stripe/credit-card-flag':updateCreditCardFlagAPIDocs
};

module.exports = {
  handymanAPIPaths
};