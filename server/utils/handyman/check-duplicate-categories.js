/**
 * Checks for duplicate category_id values in the preferredServices array.
 * @param {Array<object>} preferredServices - List of preferred services.
 * @throws {Error} - If duplicate category_id values are found.
 */
const checkForDuplicateCategories = (preferredServices) => {
  try {
    const categorySet = new Set();
  
    for (const service of preferredServices) {
    
      if (categorySet.has(service.category_id)) throw {'status':400, 'message':'Duplicate service exists.'};

      categorySet.add(service.category_id);
    }
    return true;
  } catch (err){
    throw err;
  }
};

module.exports = {checkForDuplicateCategories};