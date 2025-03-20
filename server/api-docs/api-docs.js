// API paths requirements
const {handymanAPIPaths} = require('./handyman/handyman-api-docs');
const {commonAPIPaths} = require('./common/common-api-docs');

// Schema requirements
const {HandymanInfoSchema} =require('../api-docs/schema/handyman-info');
const {HandymanAddressSchema} =require('../api-docs/schema/handyman-address');
const {HandymanIdentitySchema} =require('../api-docs/schema/handyman-identity');
const {HandymanServicesSchema} =require('../api-docs/schema/handyman-services');
const {IdentityTypeSchema} =require('../api-docs/schema/identity-type');
const {ServiceCategorySchema} =require('../api-docs/schema/service-categories');
const {HandymanInsuranceSchema} = require('../api-docs/schema/handyman-insurance');
const {InsuranceTypeSchema} = require('../api-docs/schema/insurance-type');
const {HandymanLanguageSchema} = require('../api-docs/schema/handyman-languages');
const {HandymanCertificateSchema} =require('../api-docs/schema/handyman-certification');
const {PaymentDetailsSchema} =require('../api-docs/schema/payment-details');
const {InvoiceDetailsSchema} =require('../api-docs/schema/invoice-details');
const {BookingSchema} =require('../api-docs/schema/handyman-booking');
const {InvoiceCostBreakdownSchema} =require('../api-docs/schema/invoice-cost-breakdown');
const {CustomerRatingSchema} =require('../api-docs/schema/customer-rating');
const {UserInfoSchema} = require('../api-docs/schema/user-info');

// Setup DEV and DIT environment host to serve swagger API documentation
const host = process.env.NODE_ENV === 'DEV' ? 'localhost:3002' : process.env.PRODUCTION_URL;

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
    ...HandymanAddressSchema,
    ...HandymanIdentitySchema,
    ...HandymanServicesSchema,
    ...HandymanInsuranceSchema,
    ...InsuranceTypeSchema,
    ...IdentityTypeSchema,
    ...ServiceCategorySchema,
    ...HandymanLanguageSchema,
    ...IdentityTypeSchema,
    ...ServiceCategorySchema,
    ...HandymanCertificateSchema,
    ...PaymentDetailsSchema,
    ...InvoiceDetailsSchema,
    ...BookingSchema,
    ...InvoiceCostBreakdownSchema,
    ...CustomerRatingSchema,
    ...UserInfoSchema
  }
};

module.exports = {
  apiDocs
};