const dbModel = require('../../models/db-connection'); 
const space = require('../space/space-delete-object');  

/**
 * Deletes a portfolio for a specific handyman from the database.
 * @param {number} portfolio_id - The ID of the portfolio to be deleted.
 * @param {number} handyman_id - The ID of the handyman to verify ownership.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Promise<Object>} A message indicating success or failure.
 */
const deletePortfolio = async (portfolio_id, handyman_id) => {
  // Initialize database models
  const db = await dbModel.initializeModels();

  try {
    /**
     * Fetch portfolio details along with associated media files
     * To ensure the portfolio exists and belongs to the handyman.
     */
    const portfolioDetails = await db.handymanPortfolio.findOne({
      'where':{portfolio_id, handyman_id},
      'attributes':['portfolio_id'],
      'include':[
        {
          'model':db.portfolioMedia,
          'as':'portfolioMedia',
          'attributes':['file_path']
        }
      ]
    });

    // If portfolio is not found, throw an error
    if (!portfolioDetails) throw {'status':404, 'message':'Portfolio details not found'};

    // Extract all file paths if media exists
    const filePaths = portfolioDetails.portfolioMedia?.map(media => media.file_path) || [];

    // Start transaction
    const transaction = await db.sequelize.transaction();

    try {
      // Delete portfolio record from database
      await db.handymanPortfolio.destroy({
        'where':{portfolio_id, handyman_id},
        transaction
      });

      /**
       * Using Promise.all to delete multiple files concurrently:
       * - When multiple asynchronous operations (like deleting files) are independent and can be performed simultaneously.
       * - Promise.all is used to initiate all operations at once.
       * - If any deletion operation fails (i.e., the promise rejects), Promise.all will reject immediately, allowing for prompt error handling.
       */
      if (filePaths.length) {
        await Promise.all(filePaths.map(async (filePath) => {
          const deletedFile = await space.deleteObjectFromSpace(filePath);
          if (!deletedFile) throw {'status':500, 'message':'Failed to delete portfolio media file'};
        }));
      }

      // Commit transaction
      await transaction.commit();

      return {'message':'Portfolio deleted successfully'};
    } catch (error) {
      // Rollback transaction if error occurs
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while deleting portfolio : ', error);
    throw error;
  }
};

module.exports = {deletePortfolio};

