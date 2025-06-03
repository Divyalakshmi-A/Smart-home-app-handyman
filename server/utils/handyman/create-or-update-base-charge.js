/**
 * Creates or updates base charges in the handymanPricing table.
 *
 * @param {Object} baseChargesDetails - The details of the base charges to create or update.
 * @param {String} [baseChargesDetails.price_id] - The ID of the base charge to update. If null, a new record will be created.
 * @param {String} baseChargesDetails.service_id - The ID of the service associated with the base charge.
 * @param {Number} baseChargesDetails.base_charge - The amount of the base charge.
 * @param {String} baseChargesDetails.base_charge_type - The type of the base charge.
 * @param {Object} db - The database instance.
 * @returns {Promise<Object>} A promise that resolves to an object containing a message and status code.
 * @throws {Error} Will throw an error if the upsert operation fails.
 */
const createOrUpdateBaseCharges = async (baseChargesDetails, db) => {
  try {
    
    /**
     * Perform the upsert operation on the handymanPricing table.
     * This will create record when the price_id is null.
     * Or will update the data if the price_id is provided.
     */
    const upsertResult = await db.handymanPricing.upsert({
      'price_id':baseChargesDetails?.price_id || null,
      'service_id':baseChargesDetails?.service_id || null,
      'base_charge':baseChargesDetails?.base_charge.toFixed(2) || null,
      'base_charge_type':baseChargesDetails?.base_charge_type || null
    });

    if (baseChargesDetails.price_id && upsertResult) return {'message':'Base charges updated successfully', 'status':200};
    else if (upsertResult)  return {'message':'Base charges Added successfully', 'status':200};
    else throw {'message':'Failed to update base charges', 'status':400};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Failed to update base charges: ${error}`);
    throw error;
  }
};

/**
 * Checks if a base charge exists in the handymanPricing table based on the provided condition.
 *
 * @param {Object} condition - The condition to match in the database query.
 * @param {String} [condition.service_id] - The ID of the service to check.
 * @param {String} [condition.price_id] - The ID of the base charge for particular service.
 * @returns {Promise<Object|null>} A promise that resolves to the matching record if found, or null if no match is found.
 */
const checkBaseChargeExists = async (condition, db) => {
  try {
    const result = await db.handymanPricing.findOne({
      'where':condition,
      'attributes':['service_id', 'base_charge']
    });
    return result;
  } catch (error) {
    throw error;
  }

};
module.exports = {createOrUpdateBaseCharges, checkBaseChargeExists};