/**
 * Stores the services provided by handyman in the database.
 *
 * @param {Array} validCategoryIds The list of valid categories provided by the handyman.
 * @param {string|number} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance containing models.
 * @param {Object} transaction - Database transaction object.
 * @returns {Promise<Object>} - Returns the stored services provided by handyman.
 * @throws {Error} - Throws an error if service storage fails.
 */

const storeProvidingServices = async (validCategoryIds, handymanId, db, transaction) => {
  try {
    // Prepare bulk insert data
    const handymanServices = validCategoryIds.map(categoryId => ({
      'handyman_id':handymanId,
      'category_id':categoryId
    }));

    // Store data using bulkCreate
    const response = await db.handymanServices.bulkCreate(handymanServices, {transaction});

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing services: ', error);
    throw error;
  }
};

/**
 * Validates the service categories provided by a handyman.
 *
 * This function checks if the service categories listed in `handymanInfo.providingServices`
 * are valid by comparing them against the entries in the `serviceCategory` table of the database.
 *
 * @async
 * @param {Object} handymanInfo - The handyman's information.
 * @param {Object} db - The database connection object.
 * @returns {Array<number>} A promise that resolves to an array of valid service category IDs.
 * @throws {Object} Throws an error object with a message and status code if any service category is invalid.
 */
const validateServices = async(handymanInfo, db) => {
  try {
    // Fetch valid service categories
    const isValidService = await db.serviceCategory.findAll({
      'where':{'category_id':handymanInfo?.providingServices}
    });

    // Extract valid category IDs
    const validCategoryIds = isValidService.map(service => service.category_id);

    // Check if all provided IDs exist in DB
    if (handymanInfo?.providingServices.length !== validCategoryIds.length) throw {'message':'Invalid service category', 'status':404};

    return validCategoryIds;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing services: ', error);
    throw error;
  }

};

module.exports = {storeProvidingServices, validateServices};
