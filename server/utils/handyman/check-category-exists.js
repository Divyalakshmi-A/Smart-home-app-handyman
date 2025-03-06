/**
 * Check if given category IDs exist in the service_category table.
 * @param {object} db - Database connection object.
 * @param {Array<number>} categoryIds - The category IDs to validate.
 * @throws {Error} - If any category does not exist.
 */
const checkCategoryExists = async (db, categoryIds) => {
  try {
    const existingCategories = await db.serviceCategory.findAll({
      'where':{'category_id':{[db.Sequelize.Op.in]:categoryIds}},
      'attributes':['category_id']
    });

    const existingCategoryIds = new Set(existingCategories.map(cat => cat.category_id));
    const missingCategoryIds = categoryIds.filter(id => !existingCategoryIds.has(id));

    if (missingCategoryIds.length > 0) throw {'status':400, 'message':'Service Categories do not exist'};

    return true;
  } catch (err) {
    throw err;
  }
};

module.exports = {checkCategoryExists};