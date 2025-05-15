const model = require('../../models/db-connection');
const space = require('../../services/space/space-put-object');

const createServiceCategory = async (category, filepath) => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();
 
    // Create new service category
    return  db.serviceCategory.create({
      'category':category,
      'file_path':filepath,
      'status':'Inactive'
    });
  } catch (error){
    throw error;
  }
};

const storeFileInSpace = async (file, category) => {
  try {
    // Check if the file type is valid
    const validFileFormats = ['svg'];
    const fileExtension = file.mimetype.split('/')[1];


    // Throw error if file type is invalid
    if (!validFileFormats.includes(fileExtension)) throw {'status':400, 'message':'Only SVG files are allowed.'};

    // Rename the file for uniqueness
    file.originalname = `${file?.originalname.split('.')[0]}-${category}.${fileExtension}`;

    // Upload new file in Digital Ocean
    const filePath = await space.putObjectInSpace(file, 'handyman/services');

    if (!filePath) throw {'status':400, 'message':'Failed to upload file'};
    
    // Return file path
    return {filePath};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(`Error uploading file to Digital Ocean: ${error}`);    
    throw error;
  }
};

module.exports = {createServiceCategory, storeFileInSpace}; 
