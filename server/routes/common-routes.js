const {getIdentityTypesAPI} = require('../controller/common/get-identity-types-api');
const {getServiceCategoriesAPI} = require('../controller/common/get-service-categories-api');

const commonRoutes = (app) => {
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));

  // Get Service Category API
  app.get('/api/service-category', getServiceCategoriesAPI);

  // Get Identity type API
  app.get('/api/identity-type', getIdentityTypesAPI);
};

module.exports = {commonRoutes};