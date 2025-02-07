/**
 * Stores the languages known by handyman in the handymanLanguage Table.
 *
 * @param {Object} handymanInfo - Handyman's details including address.
 * @param {string|number} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance containing models.
 * @param {Object} transaction - Database transaction object.
 * @returns {Promise<Object>} - Returns the stored languages known records.
 * @throws {Error} - Throws an error if language storage fails.
 */


const storeLanguagesKnown = async(handymanInfo, handymanId, db, transaction) => {
  try {
    // Prepare bulk insert data
    const handymanLanguages = handymanInfo?.languagesKnown.map(lang => ({
      'handyman_id':handymanId,
      'language':lang
    }));

    const response = await db.handymanLanguage.bulkCreate(handymanLanguages, {transaction});

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing language: ', error);
    throw error;
  }

};

module.exports = {storeLanguagesKnown};