/**
 * Checks for duplicate category_id values in the preferredServices array.
 * Ensures that a handyman does not select the same service category multiple times.
 * @param {Array<object>} preferredServices - List of preferred services containing category_id.
 * @throws {Error} - Throws an error if duplicate category_id values are found.
 * @returns {boolean} - Returns true if no duplicates are found.
 */
const checkForDuplicateCategories = (preferredServices) => {
  try {
    // Create a Set to track unique category_id values.
    const categorySet = new Set();
  
    // Iterate over each service in the preferredServices array.
    for (const service of preferredServices) {
      // If category_id is already in the Set, throw an error.
      if (categorySet.has(service.category_id)) throw {'status':400, 'message':'Duplicate service exists.'};
      
      // Add category_id to the Set to track its existence.
      categorySet.add(service.category_id);
    }

    // Return true if no duplicates are found.
    return true;
  } catch (err) {
    throw err;
  }
};

module.exports = {checkForDuplicateCategories};