const utils = require('../../utils/common/hash-password');
const storeHandymanDetails = async (handymanInfo, db, transaction ) => {
  try {

    const isHandymanExists = await db.handymanInfo.findOne({'where':{'email_id': handymanInfo?.emailId}});
    if (isHandymanExists) throw {'message':'Handyman already exists with this email Id.', 'status':409};

    // Calling this function to Hash the Password before Storing
    const hashedPassword = await utils.hashPassword(handymanInfo.password);

    // Creating the database Query to store User Registration information
    const handymanDetail = await db.handymanInfo.create({
      'first_name':handymanInfo?.firstName,
      'last_name':handymanInfo?.lastName,
      'email_id':handymanInfo?.emailId,
      'password':hashedPassword,
      'contact_number':handymanInfo?.mobileNumber ,
      'alternate_contact_number':handymanInfo?.alternateMobileNumber,
      'year_of_experience':handymanInfo?.yearOfExperience
    },transaction);

    return handymanDetail;
  } catch (error) {
    throw error;
  }
}
module.exports = {storeHandymanDetails}