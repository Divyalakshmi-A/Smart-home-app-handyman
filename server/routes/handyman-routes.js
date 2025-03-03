const {loginAPI} = require('../controller/handyman/login-api');
const {emailVerificationAPI} = require('../controller/handyman/email-verification-api');
const {registerAPI} = require('../controller/handyman/register-api');
const {updatePersonalAndAddressInfoAPI} = require('../controller/handyman/update-personal-and-address-info-api');
const {verifyToken} = require('../middleware/verify-token');
const {updateServiceBookingStatusAPI} = require('../controller/handyman/update-service-booking-status-api');
const {createOrUpdatePortfolioAPI} = require('../controller/handyman/create-or-update-portfolio-api');
const {getAllServiceRequestAPI} = require('../controller/handyman/get-all-service-request-api');
const {deleteInsuranceDetailsAPI} = require('../controller/handyman/delete-insurance-details-api');

const handymanRoutes = (app) => {
  // login API
  app.post('/api/login', loginAPI);

  // verify handymanEmailId API
  app.post('/api/email-verification', emailVerificationAPI);

  // register handyman API
  app.post('/api/register', registerAPI);

  // Update Handyman Personal Info
  app.put('/api/handyman-info', verifyToken, updatePersonalAndAddressInfoAPI);

  // Update service booking status API
  app.put('/api/service-booking-status', verifyToken, updateServiceBookingStatusAPI);

  // Get All service request API
  app.get('/api/handyman/service-request', verifyToken, getAllServiceRequestAPI);

  // Create or Update handyman Portfolio.
  app.put('/api/handyman/portfolio', verifyToken, createOrUpdatePortfolioAPI);

  // Delete insurance details API
  app.delete('/api/handyman/insurance/:insurance_id', verifyToken, deleteInsuranceDetailsAPI);

};

module.exports = {handymanRoutes};