const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

const createOrUpdatePortfolio = async (handyman_id, updatePortfolioDetails, file) => {
  try {
    const db = await model.initializeModels();

    let existingPortfolio = await db.handymanPortfolio.findOne({
      'where':{'portfolio_id':updatePortfolioDetails?.portfolio_id}
    });

    let filePath = existingPortfolio?.file_path || null;

    if (file && file.mimetype) {
      const allowedFormats = ['jpg', 'jpeg', 'png', 'mp4'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();

      if (!allowedFormats.includes(fileExtension)) {
        throw {'status':400, 'message':'Only JPG, JPEG, PNG, and MP4 files are allowed.'};
      }

      if (filePath) await remove.deleteObjectFromSpace(filePath);

      file.originalname = `${handyman_id}-${file.originalname}`;
      filePath = await space.putObjectInSpace(file, 'handyman/portfolio');
    }

    // Use `portfolio_id` in `upsert()` to ensure correct updates
    await db.handymanPortfolio.upsert({
      'portfolio_id':updatePortfolioDetails?.portfolio_id || null,
      handyman_id,
      'title':updatePortfolioDetails?.title || existingPortfolio?.title,
      'description':updatePortfolioDetails?.description || existingPortfolio?.description,
      'file_path':filePath
    });

    return {
      'message':existingPortfolio ? 'Handyman portfolio updated successfully' : 'Handyman portfolio added successfully',
      'status':200
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating handyman portfolio:', error);
    throw {'status':500, 'message':'Failed to create/update portfolio'};
  }
};

module.exports = {createOrUpdatePortfolio};