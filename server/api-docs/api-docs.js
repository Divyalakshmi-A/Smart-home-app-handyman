// API paths requirements
const {handymanAPIPaths} = require('./handyman/handyman-api-docs');

// Schema requirements
const {HandymanInfoSchema} =require('../api-docs/schema/handyman-info')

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
  },
  'definitions':{
    ...HandymanInfoSchema,

  }
};
module.exports = {
  apiDocs
};