const moment = require('moment');

const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Creates or updates a handyman portfolio with associated media files.
 * Handles portfolio creation, updates, file upload, and deletion of specified media files.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {Object} portfolioDetails - The details of the portfolio (title, description, portfolio_id).
 * @param {Array} [files=[]] - The list of files to upload for the portfolio.
 * @param {Array} [removedMediaIds=[]] - The list of portfolio media IDs to delete.
 * @returns {Object} - A success message indicating the portfolio creation or update status.
 * @throws {Object} - Throws errors with a status code and message if something goes wrong.
 */
const createOrUpdatePortfolio = async (handyman_id, portfolioDetails, files = [], removedMediaIds = []) => {
  // Initialize the database models
  const db = await model.initializeModels();

  // Start transaction
  const transaction = await db.sequelize.transaction(); 
  try {
    let existingPortfolio;
    let portfolio_id = portfolioDetails?.portfolio_id || null;

    // Check if the portfolio_id contains portfolio_id fetch the existing file path.
    if (portfolio_id) {
      existingPortfolio = await db.handymanPortfolio.findOne({
        'where':{portfolio_id, handyman_id},
        'include':[
          {
            'model':db.portfolioMedia,
            'as':'portfolioMedia',
            'attributes':['file_path', 'portfolio_media_id']
          }
        ],
        transaction
      });

      if (!existingPortfolio) throw {'status':404, 'message':'Portfolio not found for this handyman.'};
    }

    /**
     * Perform the upsert operation on the portfolio table.
     * This will create data when the portfolio_id is null.
     * Or will update the data if the portfolio_id is provided.
     * Returning true ensures we retrieve the portfolio_id after upsert 
     */
    const [portfolio] = await db.handymanPortfolio.upsert(
      {
        'portfolio_id':portfolio_id || null,
        'handyman_id':handyman_id,
        'title':portfolioDetails?.title,
        'description':portfolioDetails?.description
      },
      {transaction, 'returning':true} 
    );

    // Assign the portfolio_id after the upsert
    portfolio_id = portfolio.portfolio_id;

    /**
     * Handle deletion of specified media files
     * Filter the files that need to be deleted
     */
    if (removedMediaIds.length) {
      const existingFiles = existingPortfolio?.portfolioMedia || [];
      const mediaToDelete = existingFiles.filter(media => removedMediaIds.includes(media.portfolio_media_id));
      const filePathsToDelete = mediaToDelete.map(media => media.file_path);

      // If no matching files are found for deletion, throw an error
      if (filePathsToDelete.length === 0) throw {'status':404, 'message':'No matching media files found for the provided portfolioMediaId.'};
      
      for (const filePath of filePathsToDelete) {
        await remove.deleteObjectFromSpace(filePath);
      }
      // Delete the media records from the database
      await db.portfolioMedia.destroy({'where':{'portfolio_media_id':removedMediaIds}, transaction});
    }

    //  Upload new media files to the portfolio
    let uploadedFiles = [];

    if (files.length) {
      for (const file of files) {
        const timestamp = moment().format('YYYYMMDD-HHmmss');
        file.originalname = `${handyman_id}-${timestamp}-${file.originalname}`;
        const filePath = await space.putObjectInSpace(file, 'handyman/portfolio');
        uploadedFiles.push({portfolio_id, 'file_path':filePath});
      }
      // Create the media records
      await db.portfolioMedia.bulkCreate(uploadedFiles, {transaction});
    }

    // Ensure that at least one file exists in the portfolio
    const updatedFileCount = await db.portfolioMedia.count({'where':{portfolio_id}, transaction});

    if (updatedFileCount < 1) throw {'status':400, 'message':'At least one portfolio file is required.'};
    
    // Prepare current values for comparison
    const currentValues = {
      'title':existingPortfolio?.title || null,
      'description':existingPortfolio?.description || null
    };

    // Prepare incoming values for comparison
    const incomingValues = {
      'title':portfolioDetails?.title || null,
      'description':portfolioDetails?.description || null
    };

    /**
     * Check if all current values match the incoming values.
     * This prevents unnecessary updates when no actual changes exist.
     */
    const isAllValuesMatch = Object.entries(currentValues).every(
      ([key, value]) => String(value) === String(incomingValues[key])
    );

    if (!files.length && !removedMediaIds.length && isAllValuesMatch) throw {'status':400, 'message':'No changes to update.'};
    
    // Commit the transaction to save all changes
    await transaction.commit(); 
    return {'message':existingPortfolio ? 'Portfolio updated successfully.' : 'Portfolio created successfully.'};
  } catch (error) {
    // If an error occurs, rollback the transaction.
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating/updating handyman portfolio:', error);
    throw error;
  }
};

module.exports = {createOrUpdatePortfolio};