const crypto = require('crypto');

/**
 * Encrypts a message using AES-256-CBC encryption
 * @param {string} message - The message to encrypt 
 * @returns {string} - The encrypted message in hexadecimal format
 */
const encryptMessage = async (message) => {
  try {   
    /**
     * Create a cipher object for AES-256-CBC encryption
     *  - 'aes-256-cbc': encryption algorithm
     *  - Buffer.from(process.env.CHAT_SECRET_KEY): secret key for encryption
     *  - Buffer.from(process.env.CHAT_IV): initialization vector
     * This returns a cipher object that can be used to encrypt and decrypt data.
     */     
    const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(process.env.CHAT_SECRET_KEY), Buffer.from(process.env.CHAT_IV));

    /*
     * Encrypt the input message:
     * - cipher.update() begins the encryption process.
     * - 'message': the plain text to encrypt.
     * - 'utf-8': encoding of the input plain text message.
     * - 'hex': encoding of the encrypted output (hexadecimal format).
     * This returns a portion of the encrypted message.
     */
    let encryptedMessage = cipher.update(message, 'utf-8', 'hex');

    /*
     * Finalize the encryption:
     * - cipher.final('hex') completes the encryption process and returns the final encrypted chunk.
     * - This ensures that any remaining buffered data is processed and encrypted properly.
     * Append this to the previously encrypted chunk to form the full encrypted message.
     */
    encryptedMessage += cipher.final('hex');
    
    return encryptedMessage;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error encrypting message:', error);
    throw error;
  }
};

module.exports = {encryptMessage};