const {getIdentityTypesAPI} = require('../controller/common/get-identity-types-api');
const {getServiceCategoriesAPI} = require('../controller/common/get-service-categories-api');

const {getLicenseTypesAPI} = require('../controller/common/get-license-types-api');
const {getInsuranceTypesAPI} = require('../controller/common/get-insurance-types-api');
const {getCertificateTypesAPI} = require('../controller/common/get-certificate-types-api');

const commonRoutes = (app) => {
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // API to get all license types
  app.get('/api/licenseTypes', getLicenseTypesAPI);

  // API to get all insurance types
  app.get('/api/insuranceTypes', getInsuranceTypesAPI);

  // API to get all certificate types
  app.get('/api/certificateTypes', getCertificateTypesAPI);
};

module.exports = {commonRoutes};