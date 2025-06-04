const {Sequelize} = require('sequelize');

const {handymanInfoModel} = require('./handyman/handyman-info');
const {handymanAddressModel} = require('./handyman/handyman-address');
const {certificationTypeModel} = require('./handyman/certification-type');
const {handymanBankDetailsModel} = require('./handyman/handyman-bank-details');
const {handymanCertificateModel} = require('./handyman/handyman-certification');
const {handymanIdentityModel} = require('./handyman/handyman-identity-details');
const {handymanInsuranceModel} = require('./handyman/handyman-insurance');
const {handymanLanguageModel} = require('./handyman/handyman-language-proficiency');
const {handymanLicenseModel} = require('./handyman/handyman-license');
const {handymanPortfolioModel} = require('./handyman/handyman-portfolio');
const {handymanPricingModel} = require('./handyman/handyman-pricing');
const {handymanProfileModel} = require('./handyman/handyman-profile');
const {handymanServiceAreaModel} = require('./handyman/handyman-service-area');
const {handymanServicesModel} = require('./handyman/handyman-services');
const {handymanWorkHoursModel} = require('./handyman/handyman-work-hours');
const {handymanWorkPreferenceModel} = require('./handyman/handyman-work-preference');
const {identityTypeModel} = require('./handyman/identity-type');
const {insuranceTypeModel} = require('./handyman/insurance-type');
const {licenseTypeModel} = require('./handyman/license-type');
const {serviceCategoryModel} = require('./handyman/service-category');
const {serviceCompletionProofModel} = require('./handyman/service-completion-proof');
const {serviceProofModel} = require('./handyman/service-proof');
const {bookingModel} = require('./user/booking');
const {customerRatingModel} = require('./user/customer-rating');
const {invoiceDetailsModel} = require('./user/invoice-details');
const {paymentDetailsModel} = require('./user/payment-details');
const {userModel} = require('./user/user-info');
const {adminBankDetailsModel} = require('./admin/admin-bank-details');
const {adminLoginInfoModel} = require('./admin/admin-login-info');
const {chatModel} = require('./conversation/chat');
const {messageModel} = require('./conversation/message');
const {notificationModel} = require('./conversation/notification');
const {invoiceItemModel} = require('./user/invoice-item');
const {creditCardDetailsModel} = require('../models/handyman/credit-card-details');
const {handymanQuotesModel} = require('../models/pricequote/handyman-quote');
const {handymanQuoteItemModel} = require('../models/pricequote/handyman-quote-items');
const {priceQuoteModel} = require('../models/pricequote/price-quotes');
const {portfolioMediaModel} = require('../models/handyman/handyman-portfolio-media');
const {addressModel} = require('../models/user/address');
const {handymanFcmIdModel} = require('../models/handyman/handyman-fcm-id');
const {userFcmIdModel} = require('../models/user/user-fcm-id');
const {adminSettingModel} = require('./admin/admin-settings');
const {reviewCommentModel} = require('../models/admin/review-comments');
const {checkoutDetailsModel} = require('../models/user/checkout-details');

/**
 * Initializes and syncs all database models with Sequelize.
 * This function defines associations between the models and creates a database object
 * that holds references to the models, Sequelize, and the sequelize instance.
 * @param {object} sequelize -  The Sequelize instance used for database operations.
 * @returns {Promise<void>} Returns a promise that resolves when the models have been synced with the database.
 */
const dbModel = async (sequelize) => {
  // Initialize all models
  const handymanInfo = handymanInfoModel(sequelize, Sequelize.DataTypes);
  const handymanAddress = handymanAddressModel(sequelize, Sequelize.DataTypes);
  const certificationType = certificationTypeModel(sequelize, Sequelize.DataTypes);
  const handymanBankDetails = handymanBankDetailsModel(sequelize, Sequelize.DataTypes);
  const handymanCertificate = handymanCertificateModel(sequelize, Sequelize.DataTypes);
  const handymanIdentity = handymanIdentityModel(sequelize, Sequelize.DataTypes);
  const handymanInsurance = handymanInsuranceModel(sequelize, Sequelize.DataTypes);
  const handymanLanguage = handymanLanguageModel(sequelize, Sequelize.DataTypes);
  const handymanLicense = handymanLicenseModel(sequelize, Sequelize.DataTypes);
  const handymanPortfolio = handymanPortfolioModel(sequelize, Sequelize.DataTypes);
  const handymanPricing = handymanPricingModel(sequelize, Sequelize.DataTypes);
  const handymanProfile = handymanProfileModel(sequelize, Sequelize.DataTypes);
  const handymanServiceArea = handymanServiceAreaModel(sequelize, Sequelize.DataTypes);
  const handymanServices = handymanServicesModel(sequelize, Sequelize.DataTypes);
  const handymanWorkHours = handymanWorkHoursModel(sequelize, Sequelize.DataTypes);
  const handymanWorkPreference = handymanWorkPreferenceModel(sequelize, Sequelize.DataTypes);
  const identityType = identityTypeModel(sequelize, Sequelize.DataTypes);
  const insuranceType = insuranceTypeModel(sequelize, Sequelize.DataTypes);
  const licenseType = licenseTypeModel(sequelize, Sequelize.DataTypes);
  const serviceCategory = serviceCategoryModel(sequelize, Sequelize.DataTypes);
  const serviceCompletionProof = serviceCompletionProofModel(sequelize, Sequelize.DataTypes);
  const serviceProof = serviceProofModel(sequelize, Sequelize.DataTypes);
  const booking = bookingModel(sequelize, Sequelize.DataTypes);
  const customerRating = customerRatingModel(sequelize, Sequelize.DataTypes);
  const invoiceDetails = invoiceDetailsModel(sequelize, Sequelize.DataTypes);
  const paymentDetails = paymentDetailsModel(sequelize, Sequelize.DataTypes);
  const user = userModel(sequelize, Sequelize.DataTypes);
  const adminBankDetails = adminBankDetailsModel(sequelize, Sequelize.DataTypes);
  const adminLoginInfo = adminLoginInfoModel(sequelize, Sequelize.DataTypes);
  const adminSettings = adminSettingModel(sequelize, Sequelize.DataTypes);
  const chat = chatModel(sequelize, Sequelize.DataTypes);
  const message = messageModel(sequelize, Sequelize.DataTypes);
  const notification = notificationModel(sequelize, Sequelize.DataTypes);
  const invoiceItem = invoiceItemModel(sequelize, Sequelize.DataTypes);
  const creditCardDetails = creditCardDetailsModel(sequelize, Sequelize.DataTypes);
  const priceQuote = priceQuoteModel(sequelize, Sequelize.DataTypes);
  const handymanQuoteItem = handymanQuoteItemModel(sequelize, Sequelize.DataTypes);
  const handymanQuote = handymanQuotesModel(sequelize, Sequelize.DataTypes);
  const portfolioMedia = portfolioMediaModel(sequelize, Sequelize.DataTypes);
  const address = addressModel(sequelize, Sequelize.DataTypes);
  const handymanFcmId = handymanFcmIdModel(sequelize, Sequelize.DataTypes);
  const userFcmId = userFcmIdModel(sequelize, Sequelize.DataTypes);
  const reviewComments = reviewCommentModel(sequelize, Sequelize.DataTypes);
  const checkoutDetails = checkoutDetailsModel(sequelize, Sequelize.DataTypes);

  // ========= HANDYMAN =========

  handymanInfo.hasOne(handymanAddress, {'foreignKey':'handyman_id', 'as':'addresses'});
  handymanAddress.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanLanguage, {'foreignKey':'handyman_id', 'as':'languageProficiencies'});
  handymanLanguage.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanServices, {'foreignKey':'handyman_id', 'as':'services'});
  handymanServices.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanLicense, {'foreignKey':'handyman_id', 'as':'licenses'});
  handymanLicense.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanWorkHours, {'foreignKey':'handyman_id', 'as':'workHours'});
  handymanWorkHours.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanWorkPreference, {'foreignKey':'handyman_id', 'as':'workPreference'});
  handymanWorkPreference.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanServiceArea, {'foreignKey':'handyman_id', 'as':'serviceAreas'});
  handymanServiceArea.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanInsurance, {'foreignKey':'handyman_id', 'as':'insurances'});
  handymanInsurance.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanPortfolio, {'foreignKey':'handyman_id', 'as':'portfolio'});
  handymanPortfolio.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanBankDetails, {'foreignKey':'handyman_id', 'as':'bankDetails'});
  handymanBankDetails.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanProfile, {'foreignKey':'handyman_id', 'as':'profile'});
  handymanProfile.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanCertificate, {'foreignKey':'handyman_id', 'as':'certificates'});
  handymanCertificate.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanQuote, {'foreignKey':'handyman_id', 'as':'handymanQuote'});
  handymanQuote.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(chat, {'foreignKey':'handyman_id', 'as':'chat'});
  chat.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanIdentity, {'foreignKey':'handyman_id', 'as':'identityDetails'});
  handymanIdentity.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(creditCardDetails, {'foreignKey':'handyman_id', 'as':'creditCardDetails'});
  creditCardDetails.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanFcmId, {'foreignKey':'handyman_id', 'as':'handymanFcmId'});
  handymanFcmId.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'}); 
  
  handymanInfo.hasMany(reviewComments, {'foreignKey':'handyman_id', 'as':'reviewComments'});
  reviewComments.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'}); 
  
  identityType.hasMany(handymanIdentity, {'foreignKey':'identity_type_id', 'as':'handymanIdentity'});
  handymanIdentity.belongsTo(identityType, {'foreignKey':'identity_type_id', 'as':'identityType'});

  certificationType.hasMany(handymanCertificate, {'foreignKey':'certification_type_id', 'as':'handymanCertificate'});
  handymanCertificate.belongsTo(certificationType, {'foreignKey':'certification_type_id', 'as':'certificationType'});

  licenseType.hasMany(handymanLicense, {'foreignKey':'license_type_id', 'as':'handymanLicense'});
  handymanLicense.belongsTo(licenseType, {'foreignKey':'license_type_id', 'as':'licenseType'});

  insuranceType.hasMany(handymanInsurance, {'foreignKey':'insurance_type_id', 'as':'handymanInsurance'});
  handymanInsurance.belongsTo(insuranceType, {'foreignKey':'insurance_type_id', 'as':'insuranceType'});

  serviceCategory.hasMany(handymanServices, {'foreignKey':'category_id', 'as':'handymanServices'});
  handymanServices.belongsTo(serviceCategory, {'foreignKey':'category_id', 'as':'serviceCategory'});

  invoiceDetails.hasOne(paymentDetails, {'foreignKey':'invoice_id', 'as':'paymentDetails'});
  paymentDetails.belongsTo(invoiceDetails, {'foreignKey':'invoice_id', 'as':'invoices'});

  invoiceDetails.hasMany(invoiceItem, {'foreignKey':'invoice_id', 'as':'invoiceItem'});
  invoiceItem.belongsTo(invoiceDetails, {'foreignKey':'invoice_id', 'as':'invoices'});

  handymanInfo.hasMany(notification, {'foreignKey':'recipient_id', 'as':'notification'});
  notification.belongsTo(handymanInfo, {'foreignKey':'recipient_id', 'as':'handyman'});

  // ========= USER =========

  user.hasMany(booking, {'foreignKey':'user_id', 'as':'bookings'});
  booking.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(priceQuote, {'foreignKey':'user_id', 'as':'priceQuote'});
  priceQuote.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(chat, {'foreignKey':'user_id', 'as':'chat'});
  chat.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(userFcmId, {'foreignKey':'user_id', 'as':'userFcmId'});
  userFcmId.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  priceQuote.hasMany(handymanQuote, {'foreignKey':'quote_id', 'as':'handymanQuote'});
  handymanQuote.belongsTo(priceQuote, {'foreignKey':'quote_id', 'as':'priceQuote'});

  priceQuote.hasMany(notification, {'foreignKey':'quote_id', 'as':'notification'});
  notification.belongsTo(priceQuote, {'foreignKey':'quote_id', 'as':'priceQuote'});

  user.hasMany(notification, {'foreignKey':'recipient_id', 'as':'notification'});
  notification.belongsTo(user, {'foreignKey':'recipient_id', 'as':'user'});

  user.hasMany(checkoutDetails, {'foreignKey':'user_id', 'as':'checkoutDetails'});
  checkoutDetails.belongsTo(user, {'foreignKey':'user_id', 'as':'users'});

  // ========= BOOKING =========

  booking.hasOne(invoiceDetails, {'foreignKey':'booking_id', 'as':'invoices'});
  invoiceDetails.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(customerRating, {'foreignKey':'booking_id', 'as':'rating'});
  customerRating.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(notification, {'foreignKey':'booking_id', 'as':'notification'});
  notification.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasOne(serviceProof, {'foreignKey':'booking_id', 'as':'serviceProof'});
  serviceProof.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(chat, {'foreignKey':'booking_id', 'as':'chat'});
  chat.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  serviceProof.hasMany(serviceCompletionProof, {'foreignKey':'proof_id', 'as':'serviceCompletionProof'});
  serviceCompletionProof.belongsTo(serviceProof, {'foreignKey':'proof_id', 'as':'serviceProof'});

  handymanPortfolio.hasMany(portfolioMedia, {'foreignKey':'portfolio_id', 'as':'portfolioMedia'});
  portfolioMedia.belongsTo(handymanPortfolio, {'foreignKey':'portfolio_id', 'as':'handymanPortfolio'});
  
  // ========= SERVICE =========

  handymanQuote.hasMany(handymanQuoteItem, {'foreignKey':'quote_response_id', 'as':'handymanQuoteItem'});
  handymanQuoteItem.belongsTo(handymanQuote, {'foreignKey':'quote_response_id', 'as':'handymanQuote'});

  handymanServices.hasMany(booking, {'foreignKey':'service_id', 'as':'bookings'});
  booking.belongsTo(handymanServices, {'foreignKey':'service_id', 'as':'handymanServices'});

  handymanServices.hasOne(handymanPricing, {'foreignKey':'service_id', 'as':'handymanPricing'});
  handymanPricing.belongsTo(handymanServices, {'foreignKey':'service_id', 'as':'handymanServices'});

  serviceCategory.hasMany(priceQuote, {'foreignKey':'category_id', 'as':'priceQuote'});
  priceQuote.belongsTo(serviceCategory, {'foreignKey':'category_id', 'as':'serviceCategory'});

  // ========= MESSAGING =========

  chat.hasMany(message, {'foreignKey':'chat_id', 'as':'message'});
  message.belongsTo(chat, {'foreignKey':'chat_id', 'as':'chat'});

  chat.hasMany(notification, {'foreignKey':'chat_id', 'as':'notification'});
  notification.belongsTo(chat, {'foreignKey':'chat_id', 'as':'chat'});

  // ========= ADMIN =========

  adminLoginInfo.hasOne(adminBankDetails, {'foreignKey':'admin_id', 'as':'adminBankDetail'});
  adminBankDetails.belongsTo(adminLoginInfo, {'foreignKey':'admin_id', 'as':'admin'});

  const db = {
    Sequelize,
    sequelize, handymanInfo, handymanAddress, certificationType, handymanBankDetails,
    handymanCertificate, handymanIdentity, handymanInsurance, handymanLanguage,
    handymanLicense, handymanPortfolio, handymanPricing, handymanProfile,
    handymanServiceArea, handymanServices, handymanWorkHours,
    handymanWorkPreference, identityType, insuranceType,
    licenseType, serviceCategory, serviceCompletionProof, serviceProof,
    booking, customerRating, invoiceDetails,
    paymentDetails, user, adminBankDetails, adminSettings,
    adminLoginInfo, chat, message, notification, invoiceItem, creditCardDetails, handymanQuote, handymanQuoteItem, 
    priceQuote, portfolioMedia, address, handymanFcmId, userFcmId, reviewComments, checkoutDetails
  };

  // Sync all models with the database
  // db.sequelize.sync({'force':false})
  //   .then(() => {
  //     process.stdout.write('Tables are synced!');
  //   })
  //   .catch((error) => {
  //     process.stdout.write('Error syncing models:', error);
  //   });
  
  return db;
};

module.exports = {dbModel};