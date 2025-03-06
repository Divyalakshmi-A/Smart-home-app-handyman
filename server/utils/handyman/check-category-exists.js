/**
 * Checks if the given category_id exists in the service_category table.
 * @param {object} db - Database connection object.
 * @param {number} category_id - The category ID to validate.
 * @throws {Error} - If the category does not exist.
 */
const CheckCategoryExists = async (db, category_id) => {
  try {
    const categoryExists = await db.serviceCategory.findOne({
      'where':{category_id}
    });

    if (!categoryExists) throw {'status':400, 'message':'Service Category does not exist.'};

    return true;
  } catch (err){
    throw err;
  }
};

module.exports = {CheckCategoryExists};