const bcrypt = require('bcrypt');

/**
 * Convert out readable password to hashed password using bcrypt and salt algorithm.
 * @param {String} password
 * @returns {String} hashed password
 */
const hashPassword = async (password) => {

  // SaltRounds => Random words adding levels (the more levels the more random characters will be added)
  const saltRounds = 10;

  try {

    // generate random characters using salt algorithm
    const salt = await bcrypt.genSalt(saltRounds);

    // Hash our password using salt algorithm generated random characters
    const hash = await bcrypt.hash(password, salt);
    return hash;
  } catch (error) {
    throw error;
  }
};

/**
 * Function to check if the hashed password is same as the given password using bcrypt compare function.
 * @param {String} currentPassword
 * @param {String} hashedPassword
 * @returns {Boolean} if the hashed password is the same as the given password
 */
const comparePassword = async (currentPassword, hashedPassword) => {

  try {

    // Check if the hashed password is the same as the given non hashed password
    return await bcrypt.compare(currentPassword, hashedPassword);
  } catch (error) {
    throw error;
  }
};

module.exports = {hashPassword, comparePassword};