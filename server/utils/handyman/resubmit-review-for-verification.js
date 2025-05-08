const moment = require('moment');

/**
 * Updates the status of a handyman's respective document (Certificate, License, or Profile) to 'pending'
 * if the current status is 'reviewed'.
 *
 * @param {Object} entity - Sequelize model for the document type.
 * @param {Object} transaction - Sequelize transaction object.
 * @param {number} handymanId - Handyman ID.
 * @param {string} statusField - Field name to update (e.g., 'reviewed_status', 'status').
 * @param {string} type - Type of document (Certificate, License, Profile).
 * @returns {Promise<Object>} - Success message.
 * @throws {Error} Throws an error if the insurance file is not found.
 */
const resubmitHandymanDocumentStatus = async (entity, transaction, handymanId, statusField, type) => {  
  try {
    // Fetch the handyman Detail from the respective entity using the handymanId
    const handymanDetails = await entity.findOne({
      'where':{'handyman_id':handymanId}
    });

    if (!handymanDetails && entity === 'handymanInfo') throw {'status':404, 'message':'Handyman not found.'};
    
    else if (!handymanDetails) throw {'status':404, 'message':`${type} not found.`}; 

    // Check if the current status of the document is 'Reviewed'
    if (handymanDetails[statusField] === 'Reviewed') {
      // Update the status to 'Pending' for that handyman in a transaction
      await entity.update(
        {[statusField]:'Pending'},
        {'where':{'handyman_id':handymanId}, transaction}
      );

      // Return success message if update is performed
      return {'message':`${type} has been resubmitted successfully`};
    } else throw {'status':400, 'message':'Only reviewed documents can be resubmitted'};
  } catch (error) {
    throw error;
  }
};


/**
 * Updates the `resubmitted_at` field in `handymanResubmissions` table using UTC time.
 *
 * @param {string} type - Document type.
 * @param {number} handymanId - Handyman ID.
 * @param {Object} db - Initialized Sequelize DB instance.
 * @param {Object} transaction - Sequelize transaction object.
 * @returns {Boolean} - Return true on successful update
 * @throws {Error} Throws an error if the insurance file is not found.
 */
const setResubmissionTimestamp = async (type, handyman_id, db, transaction) => {
  try {
    // Fetch all review comments for the given handyman_id
    const handymanDetails = await db.reviewComments.findAll({
      'where':{'handyman_id':handyman_id}
    });
    
    // If no review comments found for the handyman, throw a 'Handyman not found' error
    if (!handymanDetails || handymanDetails.length === 0) throw {'status':400, 'message':'Admin has not reviewed yet.'};
    
    // Check if the specified document type exists in the handyman's review comments
    const isDocumentTypeMatch = handymanDetails.find(document => document.type === type);

    // If type is not found for the handyman, throw error 
    if (!isDocumentTypeMatch) throw {'status':400, 'message':'Document type does not belong to this handyman'};
    
    /**
     * Format the current UTC time as a string in the format: 'YYYY-MM-DD HH:mm:ss.SSS+00'
     * This format includes date, time, milliseconds, and UTC offset
     */
    const formattedDate = `${moment.utc().format('YYYY-MM-DD HH:mm:ss.SSS')  }+00`;

    // Update the 'resubmitted_at' timestamp only for entries where it is currently null
    await db.reviewComments.update(
      {'resubmitted_at':formattedDate},
      {'where':{handyman_id, type, 'resubmitted_at':null}, transaction}
    );

    // Return true on successful update
    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {resubmitHandymanDocumentStatus, setResubmissionTimestamp};