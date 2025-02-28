const dbModel = require('../../models/db-connection'); 
const space = require('../space/space-delete-object');  

/**
 * Deletes a portfolio for a specific handyman from the database.
 * @param {number} portfolio_id - The ID of the portfolio to be deleted.
 * @param {number} handyman_id - The ID of the handyman to verify ownership.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} An object containing a success message and the deletion response.
 */
const deletePortfolio = async (portfolio_id, handyman_id) => {
  try {
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Fetch portfolio file path from the database
    const portfolio = await db.handymanPortfolio.findOne({
      // Only retrieve file_path attribute
      'attributes':['file_path'], 
      'where':{
        // Ensure portfolio belongs to the handyman
        'portfolio_id':portfolio_id,
        'handyman_id':handyman_id
      }
    });

    // Throw an error if the portfolio does not exist or does not belong to the handyman
    if (!portfolio) {
      throw {
        'status':400,
        'message':'Portfolio not found or does not belong to the specified handyman'
      };
    }

    // Delete the portfolio file from the space (storage) if needed
    const deletedFile = await space.deleteObjectFromSpace(portfolio?.file_path);

    // Throw an error if the portfolio file deletion fails
    if (!deletedFile) {
      throw {
        'status':400,
        'message':'Failed to delete portfolio file'
      };
    }

    // Delete the portfolio record from the database
    const response = await db.handymanPortfolio.destroy({
      'where':{
        'portfolio_id':portfolio_id,
        'handyman_id':handyman_id
      }
    });

    return {'message':'Portfolio deleted successfully', response};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error, 'Error in Deleting portfolio');
    throw new Error('An unexpected error occurred while deleting portfolio');
  }
};

module.exports = {deletePortfolio}; 
