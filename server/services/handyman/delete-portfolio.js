const dbModel = require('../../models/db-connection'); 
const space = require('../space/space-delete-object');  

/**
 * Deletes a portfolio for a specific handyman from the database.
 * @param {number} portfolio_id - The ID of the portfolio to be deleted.
 * @param {number} handyman_id - The ID of the handyman to verify ownership.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} An object containing a success message.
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
<<<<<<< HEAD
    if (!portfolio) throw {'status':400, 'message':'Portfolio not found or does not belong to the specified handyman'};
=======
    if (!portfolio) throw {statusCode: 404, message: 'Portfolio not found or does not belong to the specified handyman'};
>>>>>>> eedcab41a755451f96994d64795f3fc4f50d35cd
    
    // Delete the portfolio file from the space (storage) if needed
    const deletedFile = await space.deleteObjectFromSpace(portfolio?.file_path);

    // Throw an error if the portfolio file deletion fails
<<<<<<< HEAD
    if (!deletedFile) throw {'status':500, 'message':'Failed to delete portfolio file'};
=======
    if (!deletedFile) throw {statusCode: 400, message: 'Failed to delete portfolio file'};
>>>>>>> eedcab41a755451f96994d64795f3fc4f50d35cd
    
    // Delete the portfolio record from the database
    const response = await db.handymanPortfolio.destroy({
      'where':{
        'portfolio_id':portfolio_id,
        'handyman_id':handyman_id
      }
    });

<<<<<<< HEAD
    if (!response) throw {'status':500, 'message':'Failed to delete portfolio.'};
=======
    if (!response) throw {statusCode: 400, message: 'Failed to delete portfolio.'};
>>>>>>> eedcab41a755451f96994d64795f3fc4f50d35cd

    return {'message':'Portfolio deleted successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in deleting portfolio:', error);
    throw error;
  }
};

module.exports = {deletePortfolio}; 
