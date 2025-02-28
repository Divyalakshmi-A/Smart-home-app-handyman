const dbModel = require('../../models/db-connection');
const space = require('../space/space-delete-object');

const deletePortfolio = async (certificate_id, handyman_id) => {
  try {
    const db = await dbModel.initializeModels();

    // eslint-disable-next-line no-console
    console.log('Checking Portfolio for deletion:', {certificate_id_id, handyman_id});

    // Verify Certificate exists and belongs to handyman
    const Certificate = await db.handymanPortfolio.findOne({
      'attributes':['file_path'],
      'where':{
        'certificate_id':certificate_id,
        'handyman_id':handyman_id
      }
    });

    if (!portfolio) {
      throw {'status':400, 'message':'Portfolio not found or does not belong to the specified handyman'};
    }

    // Delete portfolio
    const deletedCount = await db.handymanPortfolio.destroy({
      'where':{portfolio_id, handyman_id}
    });

    if (deletedCount === 0) {
      throw {'status':400, 'message':'Failed to delete portfolio. Please try again.'};
    }

    return {'message':'Portfolio deleted successfully'};
  } catch (error) {
    throw error;
  }
};

module.exports={deletePortfolio};
