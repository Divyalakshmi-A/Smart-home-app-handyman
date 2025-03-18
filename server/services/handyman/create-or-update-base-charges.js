const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/create-or-update-base-charge');
/**
 * Create or update a handyman's base charges details.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {Object} baseChargesDetails - Details of the base charges, including service_id and base charge type.
 * @returns {Promise<Object>} A message indicating success or failure.
 * @throws {Error} Throws an error if the operation fails.
 */
const createOrUpdateBaseCharges = async (handyman_id, baseChargesDetails) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // check if base charges are greater than $10
    if (baseChargesDetails?.base_charge < 10) throw {'message':'Very Low base Charge, Please give $10 or above', 'status':400};

    // check if base charges are less than $300
    if (baseChargesDetails?.base_charge > 300) throw {'message':'Very High Base Charge, Please choose less than or equal to $300', 'status':400};

    // Check if the service is provided by the handyman.
    const isValidServiceId = await db.handymanServices.findOne({
      'where':{
        'service_id':baseChargesDetails?.service_id,
        'is_active':true,
        'handyman_id':handyman_id
      }
    });

    if (!isValidServiceId) throw {'message':'This service is not provided by you', 'status':400};

    if (!baseChargesDetails.price_id){
      // Check if the service already has base charges.
      const isBaseChargeExists = await utils.checkBaseChargeExists({'service_id':baseChargesDetails?.service_id}, db);

      if (isBaseChargeExists) throw {'message':'Base charges already exists for this service', 'status':400};
    }

    if (baseChargesDetails.price_id) {
      // Check if the price_id is valid.
      const existingBaseChargeForService = await utils.checkBaseChargeExists({'price_id':baseChargesDetails?.price_id}, db);

      if (!existingBaseChargeForService) throw {'message':'Invalid price ID', 'status':400};

      // Check if service base charge can be updated
      if (+baseChargesDetails?.service_id !== existingBaseChargeForService?.service_id) throw {'message':'Cannot update existing service Id', 'status':400};
      
      // Check if no changes were made to the base charge.
      if (+existingBaseChargeForService.base_charge === baseChargesDetails?.base_charge) throw {'message':'No changes in base charge', 'status':400};
    }

    // Create or update the base charges for the handyman in handyman_pricing table
    const response= await utils.createOrUpdateBaseCharges(baseChargesDetails, db);
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while create or updating handyman base charges:', error);
    throw (error);
  }
};

module.exports = {createOrUpdateBaseCharges};