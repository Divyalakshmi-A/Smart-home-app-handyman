const crypto = require('crypto');

/**
 * Encrypts a message using cryptographic encryption
 * @param {string} message - The message to encrypt 
 * @returns {string} - The encrypted message
 * @throws {Error} - If there is an error in encrypting the message
 */
const encryptMessage = async (message) => {
  try {   
    // Encrypt the message using the generated key      
    const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(process.env.CHAT_SECRET_KEY), Buffer.from(process.env.CHAT_IV));

    // Encrypt the message
    let encrypted = cipher.update(message, 'utf-8', 'hex');

    // Hex encode the encrypted message
    encrypted += cipher.final('hex');
    
    return encrypted;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error encrypting message:', error);
    throw error;
  }
};

module.exports = {encryptMessage};