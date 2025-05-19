const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');

/**
 * Get all license details according to the admin input
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {string} filter - A search keyword to filter licenses by email_id, first_name, last_name, or business_name.
 * @param {string[]} select - Array of fields to include in the response (e.g., email_id, first_name, last_name, business_name).
 * @param {{ limit: number, offset: number }} limit - Pagination info with limit and offset.
 * @param {{ field: string, order: 'ASC' | 'DESC' }}[] sort - Array of sorting instructions (e.g., by license_id, createdAt, updatedAt).
 * @param {string} status - Status of the license (e.g., "Pending", "Reviewed", "Approved", "Rejected").
 * @throws {Error} - If the input is invalid.
 * @returns {Promise<object>} - Returns the license details.
 */
const getAllLicenseDetails = async (handyman_id, filter, select, limit, sort, status) => {
  try {
    // Initializing model
    const db = await dbModel.initializeModels();

    // Initializing variables
    let whereClause = {},
      attributes,
      order = [['createdAt', 'ASC']],
      offsetValue = 0,
      topValue = 20;

    let handymanAttributes = undefined;

    // Initializing constants for validation
    const validSortElement = ['license_id', 'createdAt', 'updatedAt'];

    // Setting where clause for status
    if (status) whereClause.reviewed_status = status;

    /**
     * Search the handyman
     * Valid search: email_id, first_name, last_name, business_name
     * Append search to whereClause
     */
    if (filter) {
      const isNumeric = !isNaN(filter);
      whereClause[Op.or] = [];

      if (isNumeric) {
        whereClause[Op.or].push({'handyman_id':filter});
      } else {
        whereClause[Op.or].push(
          {'$handyman.email_id$':{[Op.like]:`%${filter}%`}},
          {'$handyman.first_name$':{[Op.like]:`%${filter}%`}},
          {'$handyman.last_name$':{[Op.like]:`%${filter}%`}},
          {'$handyman.business_name$':{[Op.like]:`%${filter}%`}}
        );
      }
    }

    /**
     * Select the handyman
     * Valid select: email_id, first_name, last_name, business_name
     * Throw error if invalid input is provided
     */
    if (select) handymanAttributes = JSON.parse(select);

    /**
     * Sort the handyman
     * Valid sort: license_id, createdAt, updatedAt
     * Default sort: createdAt in ASC
     * Throw error if invalid input is provided
     */
    if (sort) {
      const parsedSort = JSON.parse(sort);
      parsedSort.forEach((field) => {
        if (!field[0] || !validSortElement.includes(field[0]) || !field[1]) {
          const err = new Error('Invalid sort field.');
          err.status = 400;
          err.name = 'GetAllLicensesDetailsError';
          throw err;
        }
      });
      order = parsedSort.map(([key, direction]) => [key, direction]);
    }

    /**
     * Pagination of the handyman
     * Throw error if invalid input is provided
     */
    if (limit) {
      const [offset, limitValue] = JSON.parse(limit).map(Number);
      if (isNaN(offset) || isNaN(limitValue)) {
        const err = new Error('Limit values must be numbers.');
        err.status = 400;
        err.name = 'GetAllLicensesDetailsError';
        throw err;
      }
      offsetValue = offset;
      topValue = limitValue;
    }

    /**
     * Include the handyman and review comments
     * If select is not provided, include review comments
     * If select is provided, do not include review comments
     */
    const include = [
      {
        'model':db.handymanInfo,
        'as':'handyman',
        'required':true,
        'where':{'status':'Approved', ...(handyman_id && {handyman_id})},
        'attributes':handymanAttributes,
        'include':select
          ? []
          : [
            {
              'model':db.reviewComments,
              'as':'reviewComments',
              'required':false,
              'attributes':['review_id', 'comment', 'type', 'resubmitted_at', 'createdAt', 'updatedAt']
            }
          ]
      }
    ];

    /**
     * Retrieves all license details from the database.
     * Returns license details with various query options like filter, select, sort, top, limit, and status.
     */
    const licenseDetails = await db.handymanLicense.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),
      order,
      'offset':offsetValue,
      'limit':topValue,
      include
    });

    /**
     * If select is provided, return only the handyman details provided in select
     * Else, return all license details
     */
    if (select) {
      const handymanDetails = licenseDetails
        .map((licenseDetails) => licenseDetails.handyman)
        .filter((handyman) => handyman !== null && handyman !== undefined);
    
      return {
        'Handyman details':handymanDetails.length > 0 ? handymanDetails : null
      };
    }
    
    return {'License details':licenseDetails.length > 0 ? licenseDetails : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving license details', error);
    throw error;
  }
};

module.exports = {getAllLicenseDetails};
