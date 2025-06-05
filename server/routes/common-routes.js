const {getIdentityTypesAPI} = require('../controller/common/get-identity-types-api');
const {getServiceCategoriesAPI} = require('../controller/common/get-service-categories-api');
const {getLicenseTypesAPI} = require('../controller/common/get-license-types-api');
const {getInsuranceTypesAPI} = require('../controller/common/get-insurance-types-api');
const {getCertificateTypesAPI} = require('../controller/common/get-certificate-types-api');
const {serveSpaceImageFile} = require('../controller/common/serve-space-image-file-api');
const {getAllLanguagesAPI} = require('../controller/handyman/get-all-languages-api');
const {getCitiesBasedStatesAPI} = require('../controller/common/get-cities-based-states-api');
const {decodeTokenAPI} = require('../controller/common/decode-token-api');
const {forgotPasswordAPI} = require('../controller/common/forgot-password-change-password-api');
const {validateOtpAPI} = require('../controller/common/forgot-password-otp-validate-api');
const {validateEmailAPI} = require('../controller/common/forgot-password-email-validate-api');
const {getLeadChargeAPI} = require('../controller/common/get-lead-charge-api');
const {verifyApprovedHandyman} = require('../middleware/verify-approved-handyman');

const commonRoutes = (app) => {
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // Get Service Category API
  app.get('/api/service-category', getServiceCategoriesAPI);

  // Get Identity type API
  app.get('/api/identity-type', getIdentityTypesAPI);

  // API to get all license types
  app.get('/api/license-types', getLicenseTypesAPI);

  // API to get all insurance types
  app.get('/api/insurance-types', getInsuranceTypesAPI);

  // API to get all certificate types
  app.get('/api/certificate-types', getCertificateTypesAPI);

  // Serve space image file API
  app.get('/api/space/image', serveSpaceImageFile);

  // Get all languages
  app.get('/api/languages', getAllLanguagesAPI);

  app.get('/api/all-cities', getCitiesBasedStatesAPI);
  
  // API to decode and verify the token
  app.post('/api/decode-token', decodeTokenAPI);

  // Forgot-password API -- change password
  app.post('/api/forgot-password-change-password', forgotPasswordAPI);

  // Forgot-password API -- validateOtp
  app.post('/api/forgot-password-validate-otp', validateOtpAPI);

  // Forgot-password API -- validateEmail
  app.post('/api/forgot-password-email-validation', validateEmailAPI);
  
  app.get('/api/decode-token', decodeTokenAPI);

  // Get lead charge API
  app.get('/api/lead-charge', verifyApprovedHandyman, getLeadChargeAPI);
};

module.exports = {commonRoutes};