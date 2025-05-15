const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/admin/create-service-category');

const createServiceCategory = async (category, file_path) => {
  try {
    const db = await dbmodel.initializeModels();

    // Check if the category_id and category_name are already in use
    const existingServiceCategory = await db.serviceCategory.findOne({
      'where':{category},
      'attributes':['category_id']
    });
    if (existingServiceCategory) throw {'status':400, 'message':'Service category already exists'};

    /**
      * Upload new file in Digital Ocean
      * The results are stored in the filePath variable
      */
    const filePath  = await utils.storeFileInSpace(file_path, category);

    // Create new service category
    await utils.createServiceCategory(category, filePath);

    return {'message':'Service category created successfully'};
  } catch (error){
    // eslint-disable-next-line no-console
    console.error('Failed in createServiceCategory service:', error);
    throw error;
        
  }
};
module.exports = {createServiceCategory};