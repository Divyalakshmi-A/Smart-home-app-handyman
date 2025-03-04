/**
 * Stores the services areas of handyman in the database.
 * @param {Object} handymanInfo - Handyman's details including address.
 * @param {string|number} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance containing models.
 * @param {Object} transaction - Database transaction object.
 * @returns {Promise<Object>} - Returns the stored services provided by handyman.
 * @throws {Error} - Throws an error if service storage fails.
 */

const storeServiceAreasOfHandyman = async (handymanInfo, handymanId, db, transaction) => {
  try {
    // Fetch valid service categories
    const isValidService = await db.serviceCategory.findAll({
      'where':{'category_id':handymanInfo?.providingServices}
    });

    // Extract valid category IDs
    const validCategoryIds = isValidService.map(service => service.category_id);

    // Check if all provided IDs exist in DB
    if (handymanInfo?.providingServices.length !== validCategoryIds.length) throw {'message':'Invalid service category', 'status':404};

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

module.exports = {storeServiceAreasOfHandyman};
