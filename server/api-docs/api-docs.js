// API paths requirements
const {handymanAPIPaths} = require('./handyman/handyman-api-docs');
const {commonAPIPaths} = require('./common/common-api-docs');

// Schema requirements
const {HandymanInfoSchema} =require('../api-docs/schema/handyman-info');
const {IdentityTypeSchema} = require('../api-docs/schema/identity-type');
const {LanguageSchema} = require('../api-docs/schema/language');
const {ServiceCategorySchema} = require('../api-docs/schema/service-category');

// Setup DEV and DIT environment host to serve swagger API documentation
const host = process.env.NODE_ENV === 'DEV' ? 'localhost:3001' : process.env.PRODUCTION_URL;

/**
 * Swagger API documents main
 */
const apiDocs = {
  'swagger':'2.0',
  'info':{
    'description':'API Documentation for Smart Home Application',
    'version':'1.0.0',
    'title':'API Documentation'
  },
  'schemes':['http', 'https'],
  'host':host,
  'basePath':'/api',
  'paths':{
    ...handymanAPIPaths,
    ...commonAPIPaths
  },
  'definitions':{
    ...HandymanInfoSchema,
    ...IdentityTypeSchema,
    ...LanguageSchema,
    ...ServiceCategorySchema

  }
};
module.exports = {
  apiDocs
};