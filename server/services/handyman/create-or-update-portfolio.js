const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

const createOrUpdatePortfolio = async (handyman_id, createOrUpdatePortfolioDetails, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch existing handyman
    const existingHandyman = await db.handymanPortfolio.findOne({
      'attributes':['file_path'],
      'where':{handyman_id}
    });

    let filePath = existingHandyman.file_path;

    // Handle profile picture update
    if (file && file.mimetype) {
      const allowedFormats = ['jpg', 'jpeg', 'png', 'mp4'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();

      if (!allowedFormats.includes(fileExtension)) throw {'status':400, 'message':'Only JPG, JPEG, PNG and MP4 files are allowed.'};

      // Delete old profile picture if exists
      if (filePath) await remove.deleteObjectFromSpace(filePath);
      
      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${file.originalname}`;

      // Upload new file
      filePath = await space.putObjectInSpace(file, 'handyman/portfolio');
    }
   
    // create or update handyman portfolio
    const upsertResult = await db.handymanPortfolio.upsert(
      {
        'portfolio_id':createOrUpdatePortfolioDetails?.portfolio_id,
        'handyman_id':createOrUpdatePortfolioDetails?.handyman_id,
        'description':createOrUpdatePortfolioDetails?.description,
        'file_path':createOrUpdatePortfolioDetails?.file_path
      }
    );
    if (createOrUpdatePortfolioDetails.portfolio_id && upsertResult) return {'message':'Handyman portfolio updated successfully', 'status':200};
    else if (upsertResult)  return {'message':'Handyman portfolio Added successfully', 'status':200};
    else throw {'message':'Failed to update address', 'status':400};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while update personal info', error);
    throw error;
  }
};

module.exports = {createOrUpdatePortfolio};