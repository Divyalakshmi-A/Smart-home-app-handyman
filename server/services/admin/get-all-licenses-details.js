const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');

/**
 * Get all license details according to the admin input
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {string} filter - A search keyword to filter licenses by email_id, first_name, last_name, or business_name.
 * @param {string[]} selectQuery - Array of fields to include in the response (e.g., email_id, first_name, last_name, business_name).
 * @param {{ limit: number, offset: number }} limit - Pagination info with limit and offset.
 * @param {{ field: string, order: 'ASC' | 'DESC' }}[] sort - Array of sorting instructions (e.g., by license_id, createdAt, updatedAt).
 * @param {string} status - Status of the license (e.g., "Pending", "Reviewed", "Approved", "Rejected").
 * @throws {Error} - If the input is invalid.
 * @returns {Promise<object>} - Returns the license details.
 */
const getAllLicensesDetails = async (handyman_id, filter, selectQuery, limit, sort, status) => {
  try {
    // Initializing model
    const db = await dbModel.initializeModels();

    // Initializing variables
    let whereClause = {};
    let attributes = undefined;
    let handymanAttributes = undefined;
    let order = [['createdAt', 'ASC']];
    let offsetValue = 0;
    let topValue = 1;

    // Initializing constants for validation
    const validStatus = ['Pending', 'Reviewed', 'Approved', 'Rejected'];
    const validSortElement = ['license_id', 'createdAt', 'updatedAt'];
    const validSelectableElement = ['email_id', 'first_name', 'last_name', 'business_name'];

    /**
     * Status filter
     * Valid status: Pending, Reviewed, Approved, Rejected
     */
    if (status) {
      if (!validStatus.includes(status)) {
        const err = new Error('Invalid status.');
        err.status = 400;
        err.name = 'GetAllLicensesDetailsError';
        throw err;
      } 
      whereClause.reviewed_status = status;
    }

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
    if (selectQuery) {
      const parsedSelect = JSON.parse(selectQuery);
      parsedSelect.forEach((field) => {
        if (!validSelectableElement.includes(field)) {
          const err = new Error('Invalid select field.');
          err.status = 400;
          err.name = 'GetAllLicensesDetailsError';
          throw err;
        }
      });
      handymanAttributes = parsedSelect;
    }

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
     * If selectQuery is not provided, include review comments
     * If selectQuery is provided, do not include review comments
     */
    const include = [
      {
        'model':db.handymanInfo,
        'as':'handyman',
        'required':true,
        'where':{'status':'Approved', ...(handyman_id && {handyman_id})},
        'attributes':handymanAttributes,
        'include':selectQuery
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
    const licenses = await db.handymanLicense.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),
      order,
      'offset':offsetValue,
      'limit':topValue,
      include
    });

    /**
     * If selectQuery is provided, return only the handyman details provided in selectQuery
     * Else, return all license details
     */
    if (selectQuery) {
      const handymanDetails = licenses
        .map((license) => license.handyman)
        .filter((handyman) => handyman !== null && handyman !== undefined);
    
      return {
        'Handyman details':handymanDetails.length > 0 ? handymanDetails : null
      };
    }
    
    return {'License details':licenses.length > 0 ? licenses : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving license details', error);
    throw error;
  }
};

module.exports = {getAllLicensesDetails};
