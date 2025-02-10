const {handymanRoutes} = require('./handyman-routes');
const {adminRoutes} = require('./admin-routes');
const {commonRoutes} = require('./common-routes');
const routes = (app) => {

  // ----> Common API Routes <--------------
  commonRoutes(app);

  // ----> Handyman API Routes <--------------
  handymanRoutes(app);

  // ----> Admin API Routes <--------------
  adminRoutes(app);
};

module.exports = {routes};