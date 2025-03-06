const model = require('../../models/db-connection');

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

    // check if base charges are less than $200
    if (baseChargesDetails?.base_charge > 200) throw {'message':'Very High Base Charge, Please choose less than $200', 'status':400};

    // Check if the service is provided by the handyman.
    const isValidServiceId = await db.handymanServices.findOne({
      'where':{
        'service_id':baseChargesDetails?.service_id,
        'handyman_id':handyman_id
      }
    });

    if (!isValidServiceId) throw {'message':'This service is not provided by you', 'status':400};

    /**
     * Checks if a base charge exists in the handymanPricing table based on the provided condition.
     *
     * @param {Object} condition - The condition to match in the database query.
     * @param {String} [condition.service_id] - The ID of the service to check.
     * @param {String} [condition.price_id] - The ID of the base charge for particular service.
     * @returns {Promise<Object|null>} A promise that resolves to the matching record if found, or null if no match is found.
     */
    const checkBaseChargeExists = async (condition) => {
      const result = await db.handymanPricing.findOne({
        'where':condition,
        'attributes':['service_id', 'base_charge']
      });
      return result;
    };

    if (!baseChargesDetails.price_id){
      // Check if the service already has base charges.
      const isBaseChargeExists = await checkBaseChargeExists({'service_id':baseChargesDetails?.service_id});

      if (isBaseChargeExists) throw {'message':'Base charges already exists for this service', 'status':400};
    }

    if (baseChargesDetails.price_id) {
      // Check if the price_id is valid.
      const existingBaseChargeForService = await checkBaseChargeExists({'price_id':baseChargesDetails?.price_id});

      if (!existingBaseChargeForService) throw {'message':'Invalid price ID', 'status':400};

      // Check if no changes were made to the base charge.
      if (+existingBaseChargeForService.base_charge === baseChargesDetails?.base_charge) throw {'message':'No changes in base charge', 'status':400};

      // Check if service base charge can be updated
      if (+baseChargesDetails?.service_id !== existingBaseChargeForService?.service_id) throw {'message':'Cannot update existing service Id', 'status':400};
    }

    /**
     * Perform the upsert operation on the handymanPricing table.
     * This will create record when the price_id is null.
     * Or will update the data if the price_id is provided.
     */
    const upsertResult = await db.handymanPricing.upsert({
      'price_id':baseChargesDetails?.price_id || null,
      'service_id':baseChargesDetails?.service_id || null,
      'base_charge':baseChargesDetails?.base_charge || null,
      'base_charge_type':baseChargesDetails?.base_charge_type || null
    });

    if (baseChargesDetails.price_id && upsertResult) return {'message':'Base charges updated successfully', 'status':200};
    else if (upsertResult)  return {'message':'Base charges Added successfully', 'status':200};
    else throw {'message':'Failed to update base charges', 'status':400};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while create or updating handyman base charges:', error);
    throw (error);
  }
};

module.exports = {createOrUpdateBaseCharges};