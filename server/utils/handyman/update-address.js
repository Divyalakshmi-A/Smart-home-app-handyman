/**
 * Updates or inserts handyman address details
 * @param {Object} db - Database connection instance
 * @param {number} handyman_id - Handyman ID
 * @param {Object} addressDetails - Address details from request
 * @param {Object} transaction - Sequelize transaction
 */
const updateAddress = async (db, handyman_id, addressDetails, transaction) => {
  // Fetch existing address
  const existingAddress = await db.handymanAddress.findOne({'where':{handyman_id}});

  if (existingAddress) {
    // Update address if it exists
    await db.handymanAddress.update(
      {
        'address_line1':addressDetails.address_line1 || null,
        'address_line2':addressDetails.address_line2 || null,
        'state':addressDetails.state || null,
        'city':addressDetails.city || null,
        'postal_code':addressDetails.postal_code || null,
        'country':addressDetails.country || null,
        'landmark':addressDetails.landmark || null
      },
      {'where':{handyman_id}, transaction}
    );
  } else {
    // Insert new address if none exists
    await db.handymanAddress.create(
      {
        handyman_id,
        'address_line1':addressDetails.address_line1 || null,
        'address_line2':addressDetails.address_line2 || null,
        'state':addressDetails.state || null,
        'city':addressDetails.city || null,
        'postal_code':addressDetails.postal_code || null,
        'country':addressDetails.country || null,
        'landmark':addressDetails.landmark || null
      },
      {transaction}
    );
  }
};

module.exports = {updateAddress};