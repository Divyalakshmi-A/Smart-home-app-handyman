// API paths requirements
const {handymanAPIPaths} = require('./handyman/handyman-api-docs');
const {stripeAPIPaths} = require('./stripe/stripe-api-docs');
const {commonAPIPaths} = require('./common/common-api-docs');
const {adminAPIPaths} = require('./admin/admin-api-docs');

// Schema requirements
const {HandymanInfoSchema} =require('./schema/handyman-info');
const {HandymanAddressSchema} =require('./schema/handyman-address');
const {HandymanIdentitySchema} =require('./schema/handyman-identity-details');
const {HandymanServicesSchema} =require('./schema/handyman-services');
const {IdentityTypeSchema} =require('./schema/identity-type');
const {ServiceCategorySchema} =require('./schema/service-category');
const {HandymanInsuranceSchema} = require('./schema/handyman-insurance');
const {InsuranceTypeSchema} = require('./schema/insurance-type');
const {HandymanLanguageSchema} = require('./schema/handyman-language-proficiency');
const {HandymanCertificateSchema} =require('./schema/handyman-certificate');
const {PaymentDetailsSchema} =require('./schema/payment-details');
const {InvoiceDetailsSchema} =require('./schema/invoice-details');
const {BookingSchema} =require('./schema/booking');
const {InvoiceItemSchema} =require('./schema/invoice-item');
const {CustomerRatingSchema} =require('./schema/customer-rating');
const {UserInfoSchema} = require('./schema/user-info');
const {AddressSchema} = require('./schema/address');
const {HandymanPortfolioSchema} = require('./schema/handyman-portfolio');
const {HandymanPortfolioMediaSchema}= require('./schema/handyman-portfolio-media');
const {NotificationSchema} = require('./schema/notification');
const {HandymanQuotesSchema} = require('./schema/handyman-quote');
const {HandymanQuoteItemSchema} = require('./schema/handyman-quote-item');
const {PriceQuoteSchema} = require('./schema/price-quote');
const {ChatSchema} = require('./schema/chat');
const {MessageSchema} = require('./schema/message');
const {HandymanFcmIdSchema} = require('./schema/handyman-fcm-id');
const {UserFcmIdSchema} = require('./schema/user-fcm-id');
const {CreditCardDetailsSchema}= require('./schema/credit-card');
const {LicenseTypeSchema}= require('./schema/license-type');
const {HandymanLicenseSchema}= require('./schema/handyman-license');
const {HandymanPricingSchema}= require('./schema/handyman-pricing');
const {HandymanServiceAreaSchema}= require('./schema/handyman-service-area');
const {HandymanWorkHoursSchema}= require('./schema/handyman-work-hours');
const {HandymanWorkPreferenceSchema}= require('./schema/handyman-work-preference');
const {ReviewCommentsSchema} = require('./schema/review-comments');
const {CheckoutDetailsSchema} = require('./schema/checkout-details');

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
    ...stripeAPIPaths,
    ...commonAPIPaths,
    ...adminAPIPaths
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
    ...HandymanCertificateSchema,
    ...PaymentDetailsSchema,
    ...InvoiceDetailsSchema,
    ...BookingSchema,
    ...InvoiceItemSchema,
    ...CustomerRatingSchema,
    ...UserInfoSchema,
    ...AddressSchema,
    ...HandymanPortfolioSchema,
    ...HandymanPortfolioMediaSchema,
    ...HandymanQuoteItemSchema,
    ...ChatSchema,
    ...MessageSchema,
    ...HandymanQuotesSchema,
    ...PriceQuoteSchema,
    ...NotificationSchema,
    ...HandymanFcmIdSchema,
    ...UserFcmIdSchema,
    ...CreditCardDetailsSchema,
    ...InsuranceTypeSchema,
    ...LicenseTypeSchema,
    ...HandymanLicenseSchema,
    ...HandymanPricingSchema,
    ...HandymanServiceAreaSchema,
    ...HandymanWorkHoursSchema,
    ...HandymanWorkPreferenceSchema,
    ...ReviewCommentsSchema,
    ...CheckoutDetailsSchema
  }
};

module.exports = {
  apiDocs
};