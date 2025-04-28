const model = require('../../models/db-connection');
const common = require('../stripe/get-credit-card-details');

/**
 * Get handyman profile by ID with different views based on approval status
 */
const getSpecificHandymanDetails= async (handyman_id) => {
  try {
    const db = await model.initializeModels(); 

    if (!handyman_id) return res.status(400).json({'message':'Handyman ID is required.'});

    // 1. Fetch Basic handyman info first
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':{
        'exclude':['password', 'fcm_id'] 
      },
      'include':[
        {
          'model':db.handymanAddress,
          'required':false 
        },
        {
          'model':db.handymanLanguage,
          'required':false 
        },
        {
          'model':db.handymanIdentity,
          'required':false 
        },
        {
          'model':db.handymanServices,
          'where':{'is_active':true},
          'required':false 
        },
        {
          'model':db.handymanServiceArea,
          'required':false 
        },
        {
          'model':db.reviewComments,
          'required':false 
        },
        // After approval
        {
          'model':db.handymanWorkHours,
          'required':false 
        },
        {
          'model':db.handymanCertificate,
          'required':false 
        },
        {
          'model':db.handymanPortfolio,
          'required':false 
        },
        {
          'model':db.handymanInsurance,
          'required':false 
        },
        {
          'model':db.handymanPricing,
          'required':false 
        },
        {
          'model':db.handymanWorkPreference,
          'required':false 
        },
        {
          'model':db.handymanLicense,
          'required':false 
        }
      ]
    });

    if (!handymanInfo) return res.status(404).json({'message':'Handyman not found.'});

    const isApproved = handymanInfo.status === 'Approved';

    // 2. Now build response object based on approval status
    const response = {'basicDetails':handymanInfo};

    if (!isApproved) {
      // BEFORE Approval (Handled with the 'include' already in the query)
      response.address = handymanInfo.handymanAddress;
      response.languageProficiency = handymanInfo.handymanLanguages;
      response.identityDetails = handymanInfo.handymanIdentities;
      response.serviceDetails = handymanInfo.handymanServices;
      response.serviceArea = handymanInfo.handymanServiceAreas;
      response.reviewHistory = handymanInfo.reviewComments;
    } else {
      // AFTER Approval (Handled with the 'include' already in the query)
      response.workHours = handymanInfo.handymanWorkHours;
      response.certificateDetails = handymanInfo.handymanCertificates;
      response.portfolio = handymanInfo.handymanPortfolios;
      response.insuranceDetails = handymanInfo.handymanInsurance;
      response.pricing = handymanInfo.handymanPricings;
      response.workPreference = handymanInfo.handymanWorkPreferences;
      response.licenseDetails = handymanInfo.handymanLicenses;

      // Fetch Stripe credit card details if approved
      const creditCardDetails = await common.getCreditCardDetails(handyman_id);
      response.creditDetails = creditCardDetails;
    }

    return response;

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman profile:', error);
    throw error;
  }
};

module.exports = {getSpecificHandymanDetails};