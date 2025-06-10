const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const model = require('../../models/db-connection');

/**
 * Function to verify the emailId
 * @param {string} otp
 * @param {string} token
 * @returns {object} message => verified or not && token => null or token
 */
const verifyEmailId = async (otp, token) => {
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);

    // checks whether the otp entered by the user is correct or not
    if (await bcrypt.compare(otp.toString(), data.otp)) {

      // Retrieve the data models
      const db = await model.initializeModels();

      // If the otp is correct then update the is_verified flag
      const updateVerificationStatus = await db.handymanInfo.update(
        {'is_verified':true},
        {'where':{'handyman_id':data.handyman_id, 'is_verified':false}}
      );

      if (updateVerificationStatus[0] === 1) {

        const handymanDetails = await db.handymanInfo.findOne({'where':{'handyman_id':data.handyman_id}});

        // Create a JWT token with the OTP, user ID, verification status and role
        const tokenData = {'handyman_id':handymanDetails.handyman_id, 'is_verified':handymanDetails.is_verified, 'email_id':handymanDetails.email_id, 'role':'Handyman'};
        const token = jwt.sign(tokenData, process.env.JWT_SECRET);

        return {'message':'Email Id verified successfully', token};
      } else throw {'message':'Email Id verification failed.', 'status':400};

    } else throw {'message':'Please enter the correct OTP.', 'status':400};

  } catch (error) {
    throw error;
  }
};

module.exports = {
  verifyEmailId
};
