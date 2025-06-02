const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {registerAPI} = require('../controller/handyman/register-api');
const {updatePersonalAndAddressInfoAPI} = require('../controller/handyman/update-personal-and-address-info-api');
const {verifyToken} = require('../middleware/verify-token');
const {updateServiceBookingStatusAPI} = require('../controller/handyman/update-service-booking-status-api');
const {createOrUpdatePortfolioAPI} = require('../controller/handyman/create-or-update-portfolio-api');
const {getAllServiceRequestAPI} = require('../controller/handyman/get-all-service-request-api');
const {deleteCertificateAPI} = require('../controller/handyman/delete-certificate-details-api');
const {deleteInsuranceDetailsAPI} = require('../controller/handyman/delete-insurance-details-api');
const {deletePortfolioAPI}= require('../controller/handyman/delete-portfolio-api');
const {getAllCustomerReviewsAPI} = require('../controller/handyman/get-all-customer-reviews-api');
const {deleteLicenseDetailsAPI} = require('../controller/handyman/delete-license-details-api');
const {getHandymanInfoAPI} = require('../controller/handyman/get-handyman-info-api');
const {updatePreferredLocationsAPI} = require('../controller/handyman/update-preferred-locations-api');
const {createOrDeleteLanguagesAPI} = require('../controller/handyman/create-or-delete-language-api');
const {updateIdProofDetailsAPI} = require('../controller/handyman/update-id-proof-details-api');
const {updateServiceDetailsAPI} = require('../controller/handyman/update-service-details-api');
const {createOrUpdateBaseChargesAPI} = require('../controller/handyman/create-or-update-base-charges-api');
const {createOrUpdateLicenseDetailsAPI} = require('../controller/handyman/create-or-update-license-details-api');
const {createOrUpdateAvailabilityAPI} = require('../controller/handyman/create-or-update-availability-api');
const {createOrUpdateInsuranceAPI} = require('../controller/handyman/create-or-update-insurance-api');
const {upsertCertificateDetailsAPI} = require('../controller/handyman/upsert-certificate-details-api');
const {storeCreditCardDetailsAPI} = require('../controller/stripe/store-credit-card-details-api');
const {getSpaceDocumentsAPI} = require('../controller/handyman/get-space-documents-api');
const {getSpecificBookingDetailsAPI} = require('../controller/handyman/get-specific-booking-details-api');
const {createCustomerAndSetupIntentAPI} = require('../controller/stripe/create-setup-intents-api');
const {verifyApprovedHandyman} = require('../middleware/verify-approved-handyman');
const {getCreditCardDetailsAPI} = require('../controller/stripe/get-credit-card-details-api');
const {deleteCreditCardDetailsAPI} = require('../controller/stripe/delete-credit-card-details-api');
const {getDashboardDetailsAPI} = require('../controller/handyman/get-dashboard-details-api');
const {createInvoiceDetailsAPI} = require('../controller/handyman/create-invoice-details-api');
const {sendOtpAPI} = require('../controller/common/send-otp-api');
const {createPriceQuoteDetailsAPI}= require('../controller/handyman/create-price-quote-api');
const {updateNotificationStatusAPI} = require('../controller/handyman/update-notification-status-api');
const {getSpecificChatAPI} = require('../controller/handyman/get-specific-chat-api');
const {getAllNotificationsAPI} = require('../controller/handyman/get-all-notifications-api');
const {updateChatStatusToReadAPI} = require('../controller/handyman/update-chat-status-to-read-api');
const {logoutAPI} = require('../controller/handyman/logout-api');
const {changePasswordAPI} = require('../controller/handyman/change-password-api');
const {verifyOtpForPaymentConfirmationAPI} = require('../controller/payment/verify-otp-for-payment-confirmation-api');
const {resubmitReviewForVerificationAPI} = require('../controller/handyman/resubmit-review-for-verification-api');
const {updateCreditCardFlag} = require('../controller/stripe/update-credit-card-flag-api');
const {onboardHandymanToStripeAPI} = require('../controller/stripe/onboard-handyman-to-stripe-api');

const handymanRoutes = (app) => {
  // login API
  app.post('/api/login', loginAPI);

  // Logout API
  app.delete('/api/logout', verifyToken, logoutAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // Resend OTP to email API
  app.post('/api/otp', sendOtpAPI);

  // register handyman API
  app.post('/api/register', registerAPI);

  // Update Handyman Personal Info
  app.put('/api/handyman-info', verifyToken, updatePersonalAndAddressInfoAPI);

  // Change handyman password API
  app.patch('/api/handyman/change-password', verifyToken, changePasswordAPI);

  // Update service booking status API
  app.put('/api/service-booking-status', verifyApprovedHandyman, updateServiceBookingStatusAPI);

  // Get All service request API
  app.get('/api/handyman/service-request', verifyApprovedHandyman, getAllServiceRequestAPI);

  // Update handyman preferred locations API
  app.put('/api/handyman/preferred-locations', verifyToken, updatePreferredLocationsAPI);

  // Create or Update handyman Portfolio.
  app.put('/api/handyman/portfolio', verifyApprovedHandyman, createOrUpdatePortfolioAPI);

  // Delete handyman certificate details
  app.delete('/api/handyman/certificate/:certificate_id', verifyApprovedHandyman, deleteCertificateAPI);

  // Delete insurance details API
  app.delete('/api/handyman/insurance/:insurance_id', verifyApprovedHandyman, deleteInsuranceDetailsAPI);

  // Delete handyman portfolio.
  app.delete('/api/handyman/portfolio/:portfolio_id', verifyApprovedHandyman, deletePortfolioAPI);

  // Delete the license details
  app.delete('/api/handyman/license/:license_id', verifyToken, deleteLicenseDetailsAPI);

  // Get Handyman Info.
  app.get('/api/handyman/info', verifyToken, getHandymanInfoAPI);

  // Get All customer reviews API
  app.get('/api/handyman/customer-reviews', verifyApprovedHandyman, getAllCustomerReviewsAPI);

  // Update handyman id proof details.
  app.put('/api/handyman/identity-proof/:identity_id', verifyToken, updateIdProofDetailsAPI);

  // Update handyman service details API
  app.put('/api/handyman/services', verifyToken, updateServiceDetailsAPI);

  // Create or Update handyman base charges API.
  app.put('/api/handyman/base-charges', verifyApprovedHandyman, createOrUpdateBaseChargesAPI);

  // Create or Delete handyman Language
  app.put('/api/handyman/languages', verifyToken, createOrDeleteLanguagesAPI);

  // Create or Update handyman license details.
  app.put('/api/handyman/license', verifyToken, createOrUpdateLicenseDetailsAPI);

  // Create or Update handyman availability API.
  app.put('/api/handyman/availability', verifyApprovedHandyman, createOrUpdateAvailabilityAPI);
  
  // Store handyman credit card details.
  app.post('/api/handyman/credit-card', verifyApprovedHandyman, storeCreditCardDetailsAPI);

  // Create or Update handyman Insurance API
  app.put('/api/handyman/insurance', verifyApprovedHandyman, createOrUpdateInsuranceAPI);

  // Create or Update Certificate details.
  app.put('/api/handyman/certificate', verifyApprovedHandyman, upsertCertificateDetailsAPI);

  // Get space documents API
  app.get('/api/handyman/documents', verifyToken, getSpaceDocumentsAPI);

  // Get dashboard details
  app.get('/api/handyman/dashboard', verifyToken, getDashboardDetailsAPI);

  // Create invoice details API
  app.post('/api/handyman/invoice/:booking_id', verifyToken, createInvoiceDetailsAPI);

  // Get specific Booking details of handyman
  app.get('/api/handyman/bookings/:booking_id', verifyApprovedHandyman, getSpecificBookingDetailsAPI);

  // Create quote details API
  app.post('/api/handyman/quote/:quote_id', verifyApprovedHandyman, createPriceQuoteDetailsAPI);
  
  // Update handyman notification status API
  app.put('/api/handyman/notifications/:notification_id', verifyApprovedHandyman, updateNotificationStatusAPI);
  
  // Get all notifications API
  app.get('/api/handyman/notifications', verifyToken, getAllNotificationsAPI);

  // Get specific chat details API
  app.get('/api/handyman/chat/:booking_id/:chat_id', verifyApprovedHandyman, getSpecificChatAPI);

  // Update chat status to read API
  app.put('/api/handyman/read-status/:chat_id', verifyApprovedHandyman, updateChatStatusToReadAPI);
  
  // Resubmit updated documents and change status to "Pending" API
  app.put('/api/handyman/resubmit-review', verifyToken, resubmitReviewForVerificationAPI);

  // ---------------------> Payment API's <-------------------- 

  // Verify OTP for payment confirmation API
  app.patch('/api/handyman/verify-otp/:invoice_id', verifyToken, verifyOtpForPaymentConfirmationAPI);

  // ---------------------> Stripe API's <--------------------

  // Create setup intent for creating a credit card details
  app.post('/api/handyman/stripe/setup-intents', verifyApprovedHandyman, createCustomerAndSetupIntentAPI );

  // Store handyman credit card details.
  app.post('/api/handyman/stripe/credit-card', verifyApprovedHandyman, storeCreditCardDetailsAPI);

  // Delete handyman credit card details.
  app.delete('/api/handyman/stripe/credit-card', verifyApprovedHandyman, deleteCreditCardDetailsAPI);

  // Get credit card details API
  app.get('/api/handyman/stripe/credit-card', verifyApprovedHandyman, getCreditCardDetailsAPI);

  // Update credit card flag API
  app.patch('/api/handyman/stripe/credit-card-flag', verifyApprovedHandyman, updateCreditCardFlag);

  // Change handyman password API
  app.patch('/api/handyman/change-password', verifyToken, changePasswordAPI);

  // Onboard handyman to stripe connect API
  app.post('/api/handyman/stripe/onboard', verifyApprovedHandyman, onboardHandymanToStripeAPI);

  // Redirect handyman to mobile app after successful onboarding
  app.get('/handyman/stripe/onboard/success', (req, res) => {
    return res.send(`<html><script>window.location.href = '${process.env.STRIPE_ONBOARDING_SUCCESS_MOBILE_URL}';</script></html>`);
  });

  // ----> Payment API

  // Verify OTP for payment confirmation API
  app.patch('/api/handyman/verify-otp/:invoice_id', verifyToken, verifyOtpForPaymentConfirmationAPI);

  // Redirect handyman to mobile app after failed onboarding
  app.get('/handyman/stripe/onboard/failed', (req, res) => {
    return res.send(`<html><script>window.location.href = '${process.env.STRIPE_ONBOARDING_FAILURE_MOBILE_URL}';</script></html>`);
  });

  // Update handyman credit card flag API
  app.patch('/api/handyman/stripe/credit-card-flag', verifyToken, updateCreditCardFlag);

};

module.exports = {handymanRoutes};