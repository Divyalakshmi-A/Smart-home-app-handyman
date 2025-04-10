const crypto = require('crypto');

/**
 * Decrypts an AES-256-CBC encrypted message string.
 * The encryption uses a symmetric key and initialization vector (IV),
 * both of which must be stored securely in environment variables:
 * - CHAT_SECRET_KEY: 32-byte secret key (256-bit)
 * - CHAT_IV: 16-byte initialization vector (128-bit)
 * @param {string} encryptedText - The encrypted message in hexadecimal format.
 * @returns {Promise<string>} - The decrypted plain text message.
 * @throws {Error} - Throws if decryption fails due to invalid key, IV, or corrupted data.
 */
const decryptMessage = async (encryptedText) => {
  try {
    // Create a decipher using AES-256-CBC with key and IV from environment variables
    const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(process.env.CHAT_SECRET_KEY), Buffer.from(process.env.CHAT_IV));

    // Decrypt the message: 'hex' input format, 'utf8' output format
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');

    // Finalize the decryption
    decrypted += decipher.final('utf8');

    // Return the decrypted plain text
    return decrypted;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error while decrypt message:', err);
    throw err;
  }
};

module.exports = {decryptMessage};