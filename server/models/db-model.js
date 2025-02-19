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
const {handymanQuotesResponseModel} = require('./handyman/handyman-quotes-response');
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
const {bookedServicesModel} = require('./user/booked-services');
const {customerRatingModel} = require('./user/customer-rating');
const {invoiceDetailsModel} = require('./user/invoice-details');
const {paymentDetailsModel} = require('./user/payment-details');
const {userModel} = require('./user/user-info');
const {userQuotesRequestModel} = require('./user/user-quotes-request');
const {adminBankDetailsModel} = require('./admin/admin-bank-details');
const {adminInfoModel} = require('./admin/admin-info');
const {messageModel} = require('./message/message');
const {messageMediaModel} = require('./message/message-media');
const {notificationModel} = require('../models/message/notification');
const {invoiceCostBreakdownModel} = require('../models/user/invoice-cost-breakdown');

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
  const handymanQuotesResponse = handymanQuotesResponseModel(sequelize, Sequelize.DataTypes);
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
  const bookedServices = bookedServicesModel(sequelize, Sequelize.DataTypes);
  const customerRating = customerRatingModel(sequelize, Sequelize.DataTypes);
  const invoiceDetails = invoiceDetailsModel(sequelize, Sequelize.DataTypes);
  const paymentDetails = paymentDetailsModel(sequelize, Sequelize.DataTypes);
  const user = userModel(sequelize, Sequelize.DataTypes);
  const userQuotesRequest = userQuotesRequestModel(sequelize, Sequelize.DataTypes);
  const adminBankDetails = adminBankDetailsModel(sequelize, Sequelize.DataTypes);
  const adminInfo = adminInfoModel(sequelize, Sequelize.DataTypes);
  const message = messageModel(sequelize, Sequelize.DataTypes);
  const messageMedia = messageMediaModel(sequelize, Sequelize.DataTypes);
  const notification = notificationModel(sequelize, Sequelize.DataTypes);
  const invoiceCostBreakdown = invoiceCostBreakdownModel(sequelize, Sequelize.DataTypes);

  // ========= HANDYMAN =========

  handymanInfo.hasMany(handymanAddress, {'foreignKey':'handyman_id', 'as':'addresses'});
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

  handymanInfo.hasMany(handymanPricing, {'foreignKey':'handyman_id', 'as':'pricing'});
  handymanPricing.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanServiceArea, {'foreignKey':'handyman_id', 'as':'serviceAreas'});
  handymanServiceArea.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanInsurance, {'foreignKey':'handyman_id', 'as':'insurances'});
  handymanInsurance.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanPortfolio, {'foreignKey':'handyman_id', 'as':'portfolio'});
  handymanPortfolio.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanBankDetails, {'foreignKey':'handyman_id', 'as':'bankDetails'});
  handymanBankDetails.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(customerRating, {'foreignKey':'handyman_id', 'as':'ratings'});
  customerRating.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasOne(handymanProfile, {'foreignKey':'handyman_id', 'as':'profile'});
  handymanProfile.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(booking, {'foreignKey':'handyman_id', 'as':'bookings'});
  booking.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(userQuotesRequest, {'foreignKey':'handyman_id', 'as':'quotesRequest'});
  userQuotesRequest.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(invoiceDetails, {'foreignKey':'handyman_id', 'as':'invoices'});
  invoiceDetails.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanCertificate, {'foreignKey':'handyman_id', 'as':'certificates'});
  handymanCertificate.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanQuotesResponse, {'foreignKey':'handyman_id', 'as':'quotesResponses'});
  handymanQuotesResponse.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(handymanIdentity, {'foreignKey':'handyman_id', 'as':'identityDetails'});
  handymanIdentity.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  handymanInfo.hasMany(serviceProof, {'foreignKey':'handyman_id', 'as':'serviceProofs'});
  serviceProof.belongsTo(handymanInfo, {'foreignKey':'handyman_id', 'as':'handyman'});

  identityType.hasOne(handymanIdentity, {'foreignKey':'identity_type_id', 'as':'handymanIdentity'});
  handymanIdentity.belongsTo(identityType, {'foreignKey':'identity_type_id', 'as':'identityType'});

  certificationType.hasOne(handymanCertificate, {'foreignKey':'certification_type_id', 'as':'handymanCertificate'});
  handymanCertificate.belongsTo(certificationType, {'foreignKey':'certification_type_id', 'as':'certificationType'});

  licenseType.hasOne(handymanLicense, {'foreignKey':'license_type_id', 'as':'handymanLicense'});
  handymanLicense.belongsTo(licenseType, {'foreignKey':'license_type_id', 'as':'licenseType'});

  insuranceType.hasOne(handymanInsurance, {'foreignKey':'insurance_type_id', 'as':'handymanInsurance'});
  handymanInsurance.belongsTo(insuranceType, {'foreignKey':'insurance_type_id', 'as':'insuranceType'});

  serviceCategory.hasOne(handymanServices, {'foreignKey':'category_id', 'as':'handymanServices'});
  handymanServices.belongsTo(serviceCategory, {'foreignKey':'category_id', 'as':'serviceCategory'});

  invoiceDetails.hasMany(paymentDetails, {'foreignKey':'invoice_id', 'as':'paymentDetails'});
  paymentDetails.belongsTo(invoiceDetails, {'foreignKey':'invoice_id', 'as':'invoices'});


  // ========= USER =========

  user.hasMany(booking, {'foreignKey':'user_id', 'as':'bookings'});
  booking.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(invoiceDetails, {'foreignKey':'user_id', 'as':'invoices'});
  invoiceDetails.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(userQuotesRequest, {'foreignKey':'user_id', 'as':'quoteRequests'});
  userQuotesRequest.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(paymentDetails, {'foreignKey':'user_id', 'as':'payment'});
  paymentDetails.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  user.hasMany(customerRating, {'foreignKey':'user_id', 'as':'ratings'});
  customerRating.belongsTo(user, {'foreignKey':'user_id', 'as':'user'});

  userQuotesRequest.hasMany(handymanQuotesResponse, {'foreignKey':'quote_id', 'as':'responses'});
  handymanQuotesResponse.belongsTo(userQuotesRequest, {'foreignKey':'quote_id', 'as':'quote'});


  // ========= BOOKING =========

  booking.hasMany(bookedServices, {'foreignKey':'booking_id', 'as':'bookedServices'});
  bookedServices.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(paymentDetails, {'foreignKey':'booking_id', 'as':'payment'});
  paymentDetails.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(invoiceDetails, {'foreignKey':'booking_id', 'as':'invoices'});
  invoiceDetails.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(customerRating, {'foreignKey':'booking_id', 'as':'rating'});
  customerRating.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(serviceProof, {'foreignKey':'booking_id', 'as':'serviceProof'});
  serviceProof.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  booking.hasMany(notification, {'foreignKey':'booking_id', 'as':'notification'});
  notification.belongsTo(booking, {'foreignKey':'booking_id', 'as':'booking'});

  serviceProof.hasOne(serviceCompletionProof, {'foreignKey':'proof_id', 'as':'serviceCompletionProof'});
  serviceCompletionProof.belongsTo(serviceProof, {'foreignKey':'proof_id', 'as':'serviceProof'});

  invoiceDetails.hasMany(invoiceCostBreakdown, {'foreignKey':'invoice_id', 'as':'invoices'});
  invoiceCostBreakdown.belongsTo(invoiceDetails, {'foreignKey':'invoice_id', 'as':'costBreakDown'});

  // ========= SERVICE =========

  handymanServices.hasMany(handymanServiceArea, {'foreignKey':'service_id', 'as':'handymanServiceArea'});
  handymanServiceArea.belongsTo(handymanServices, {'foreignKey':'service_id', 'as':'handymanServices'});

  handymanServices.hasMany(serviceCompletionProof, {'foreignKey':'service_id', 'as':'serviceCompletionProof'});
  serviceCompletionProof.belongsTo(handymanServices, {'foreignKey':'service_id', 'as':'handymanServices'});

  handymanServices.hasMany(bookedServices, {'foreignKey':'service_id', 'as':'bookedServices'});
  bookedServices.belongsTo(handymanServices, {'foreignKey':'service_id', 'as':'handymanServices'});

  userQuotesRequest.hasMany(handymanQuotesResponse, {'foreignKey':'quote_id', 'as':'handymanQuotesResponse'});
  handymanQuotesResponse.belongsTo(userQuotesRequest, {'foreignKey':'quote_id', 'as':'userQuotesRequest'});

  // ========= MESSAGING =========

  message.hasOne(messageMedia, {'foreignKey':'message_id', 'as':'media'});
  messageMedia.belongsTo(message, {'foreignKey':'message_id', 'as':'message'});

  message.belongsTo(user, {'foreignKey':'sender_id', 'as':'senderUser', 'scope':{'sender_type':'user'}});

  message.belongsTo(handymanInfo, {'foreignKey':'sender_id', 'as':'senderHandyman', 'scope':{'sender_type':'handyman'}});

  message.belongsTo(user, {'foreignKey':'receiver_id', 'as':'receiverUser', 'scope':{'receiver_type':'user'}});

  message.belongsTo(handymanInfo, {'foreignKey':'receiver_id', 'as':'receiverHandyman', 'scope':{'receiver_type':'handyman'}});

  // ========= ADMIN =========

  adminInfo.hasOne(adminBankDetails, {'foreignKey':'admin_id', 'as':'adminBankDetail'});
  adminBankDetails.belongsTo(adminInfo, {'foreignKey':'admin_id', 'as':'admin'});

  const db = {
    Sequelize,
    sequelize, handymanInfo, handymanAddress, certificationType, handymanBankDetails,
    handymanCertificate, handymanIdentity, handymanInsurance, handymanLanguage,
    handymanLicense, handymanPortfolio, handymanPricing, handymanProfile,
    handymanQuotesResponse, handymanServiceArea, handymanServices, handymanWorkHours,
    handymanWorkPreference, identityType, insuranceType,
    licenseType, serviceCategory, serviceCompletionProof, serviceProof,
    booking, bookedServices, customerRating, invoiceDetails,
    paymentDetails, user, userQuotesRequest, adminBankDetails,
    adminInfo, message, messageMedia, notification, invoiceCostBreakdown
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