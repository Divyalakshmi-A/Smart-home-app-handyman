const utils = require('../../utils/common/hash-password');

/**
 * Stores handyman details in the database.
 *
 * @param {Object} handymanInfo - Handyman registration details.
 * @param {Object} db - Database instance.
 * @param {Object} transaction - Transaction instance for atomic operations.
 * @returns {Promise<Object>} - The created handyman record.
 * @throws {Error} - Throws error if the handyman already exists or if there is a database error.
 */
const storeHandymanDetails = async (handymanInfo, db, transaction) => {
  try {
    // Check if a handyman with the provided email already exists
    const isHandymanExists = await db.handymanInfo.findOne({
      'where':{'email_id':handymanInfo?.emailId}
    });
    if (isHandymanExists) throw {'message':'Handyman already exists with this email Id.', 'status':409};

    // Hash the password before storing
    const hashedPassword = await utils.hashPassword(handymanInfo.password);

    // Create handyman record in the database
    const handymanDetail = await db.handymanInfo.create(
      {
        'type':handymanInfo.type,
        'first_name':handymanInfo?.firstName || null,
        'last_name':handymanInfo?.lastName || null,
        'business_name':handymanInfo?.businessName || null,
        'business_type':handymanInfo?.businessType || null,
        'about_me':handymanInfo?.aboutMe,
        'referral_code':handymanInfo?.referralCode || null,
        'email_id':handymanInfo?.emailId,
        'password':hashedPassword,
        'contact_number':handymanInfo?.mobileNumber,
        'alternate_contact_number':handymanInfo?.alternateMobileNumber || null,
        'year_of_experience':handymanInfo?.yearOfExperience,
        'is_background_check':handymanInfo?.isBackgroundCheck,
        'is_active':true
      },
      {transaction}
    );

    return handymanDetail;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {storeHandymanDetails};
