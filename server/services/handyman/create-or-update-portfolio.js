const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Create or update a handyman's portfolio.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {Object} portfolioDetails - Details of the portfolio, including title and description.
 * @param {Object} [file] - The uploaded file object.
 * @returns {Promise<Object>} A message indicating success or failure.
 * @throws {Error} Throws an error if the operation fails.
 */
const createOrUpdatePortfolio = async (handyman_id, portfolioDetails, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    let existingPortfolio;

    // Check if the portfolioDetails contains portfolio_id fetch the existing file path.
    if (portfolioDetails?.portfolio_id){
      existingPortfolio = await db.handymanPortfolio.findOne({
        'attribute':['file_path'],
        'where':{'portfolio_id':portfolioDetails?.portfolio_id}
      });

      if (!existingPortfolio) throw {'status':404, 'message':'Portfolio not found for this handyman.'};
    }
    let filePath = existingPortfolio?.file_path || null;
 
    let isFileChanged = false;

    // Handle portfolio image update.
    if (file) {
      // Delete the old portfolio image if exists.
      if (filePath) await remove.deleteObjectFromSpace(filePath);

      const timestamp = Date.now();

      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${timestamp}-${file.originalname}`;

      // Upload new file
      filePath = await space.putObjectInSpace(file, 'handyman/portfolio');
      isFileChanged = true;
    } else if (!portfolioDetails.portfolio_id && !file) throw {'status':400, 'message':'File required.'};

    // Prepare current values for comparison
    const currentValues = {
      'title':existingPortfolio?.title || null,
      'description':existingPortfolio?.description || null,
      'file_path':existingPortfolio?.file_path || null
    };
 
    // Prepare incoming values for comparison
    const incomingValues = {
      'title':portfolioDetails?.title || null,
      'description':portfolioDetails?.description || null,
      'file_path':filePath
    };

    /**
     * Check if all current values match the incoming values.
     * This prevents unnecessary updates when no actual changes exist.
     */
    const isAllValuesMatch = Object.entries(currentValues).every(
      ([key, value]) => String(value) === String(incomingValues[key]));
 

    if (isAllValuesMatch && !isFileChanged) throw {'status':400, 'message':'No changes to update.'};
    
    /**
     * Perform the upsert operation on the portfolio table.
     * This will create data when the portfolio_id is null.
     * Or will update the data if the portfolio_id is provided.
     */
    await db.handymanPortfolio.upsert({
      'portfolio_id':portfolioDetails?.portfolio_id || null,
      'handyman_id':handyman_id,
      'title':portfolioDetails?.title || existingPortfolio?.title,
      'description':portfolioDetails?.description || existingPortfolio?.description,
      'file_path':filePath
    });

    return {'message':existingPortfolio ? 'Handyman portfolio updated successfully.' : 'Handyman portfolio added successfully.'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while create or updating handyman portfolio:', error);
    throw (error);
  }
};

module.exports = {createOrUpdatePortfolio};