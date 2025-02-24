const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

const createOrUpdatePortfolio = async (handyman_id, updatePortfolioDetails, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    let existingPortfolio;

    // Check if the updatePortfolioDetails contains portfolio_id fetch the existing file path.
    if (updatePortfolioDetails?.portfolio_id){
      existingPortfolio = await db.handymanPortfolio.findOne({
        'attribute':['file_path'],
        'where':{'portfolio_id':updatePortfolioDetails?.portfolio_id}
      });
    }

    let filePath = existingPortfolio?.file_path || null;
 
    // Handle portfolio image update.
    if (file) {
      const allowedFormats = ['jpg', 'jpeg', 'png', 'mp4'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();

      if (!allowedFormats.includes(fileExtension)) throw {'status':400, 'message':'Only JPG, JPEG, PNG, and MP4 files are allowed.'};

      // Delete the old portfolio image if exists.
      if (filePath) await remove.deleteObjectFromSpace(filePath);

      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${file.originalname}`;

      // Upload new file
      filePath = await space.putObjectInSpace(file, 'handyman/portfolio');
    }
  
    /**
     * Perform the upsert operation on the portfolio table.
     * This will create data when the portfolio_id is null.
     * Or will update the data if the portfolio_id is provided.
     */
    await db.handymanPortfolio.upsert({
      'portfolio_id':updatePortfolioDetails?.portfolio_id || null,
      'handyman_id':handyman_id,
      'title':updatePortfolioDetails?.title || existingPortfolio?.title,
      'description':updatePortfolioDetails?.description || existingPortfolio?.description,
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