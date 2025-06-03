const {Op} = require('sequelize');

const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/admin/create-service-category');
const space = require('../../services/space/space-put-object');

/**
 * Creates a new service category with field of category name and file upload.
 *
 * @param {string} category - Name of the service category.
 * @param {object} file - Uploaded SVG file.
 * @returns {Promise<object>} Response message after successful creation.
 * @throws {Error} Throws error if category exists or if upload/DB operation fails.
 */
const createServiceCategory = async (category, file) => {
  // Initialize database models
  const db = await dbmodel.initializeModels();

  // Start a transaction
  const transaction = await db.sequelize.transaction(); 

  // Initialize file path variable
  let filePath;

  try {
    // Check if the category already exists
    const existingServiceCategory = await db.serviceCategory.findOne({
      'where':{'category':{
        [Op.iLike]:category.trim() 
      }
      },
      'attributes':['category_id']
    });

    // If category exists, throw an error
    if (existingServiceCategory) throw {'status':400, 'message':'Service category already exists'};

    // Upload file to DigitalOcean Space
    const filePath = await utils.storeFileInSpace(file);
  
    // Create service category in the database
    await db.serviceCategory.create(
      {
        category,
        'file_path':filePath,
        'is_active':true
      },
      {transaction}
    );

    // Commit the transaction
    await transaction.commit(); 
    
    return {'message':'Service category added successfully'};
  } catch (error) {
    // Rollback the transaction in case of error
    await transaction.rollback();

    // Attempt to delete uploaded file from Space if it exists
    if (filePath) {
      try {
        await space.deleteObjectInSpace(filePath);
        // eslint-disable-next-line no-console
        console.log('Rolled back file upload:', filePath);
      } catch (deleteErr) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file during rollback:', deleteErr);
      }
    }
    // eslint-disable-next-line no-console
    console.error('Failed in createServiceCategory service:', error);
    throw error;
  }
};

module.exports = {createServiceCategory};