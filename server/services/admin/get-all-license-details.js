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

    // Initializing default handyman attributes
    let handymanAttributes = undefined;

    // Initializing constants for validation
    const validSortElement = ['license_id', 'createdAt', 'updatedAt'];

    // Setting where clause for status
    if (status) whereClause.reviewed_status = status;

    /**
     * If filter is provided, check if it's a number or a string
     * If it's a number, filter by handyman_id
     * If it's a string, filter by email_id, first_name, last_name, or business_name
     * Op.or is used to match records that satisfy at least one of multiple conditions
     * Op.like is used to match a pattern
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

    // If select is provided, parse it
    if (select) handymanAttributes = JSON.parse(select);

    /**
     * If sort is provided, parse it
     * Check if the sort field is valid
     * First element must be a string and second element must be 'ASC' or 'DESC'
     * If not valid, throw error
     * If valid, set the order by mapping the field and direction
     */
    if (sort) {
      const parsedSort = JSON.parse(sort);
      parsedSort.forEach((field) => {
        if (!field[0] || !validSortElement.includes(field[0]) || !field[1]) throw {'status':400, 'message':'Invalid sort field.'};
      });
      order = parsedSort.map(([key, direction]) => [key, direction]);
    }

    /**
     * If limit is provided, parse it
     * Check if the limit values are numbers
     * If not, throw error
     * If valid, set the offset and limit
     */
    if (limit) {
      const [offset, limitValue] = JSON.parse(limit).map(Number);
      if (isNaN(offset) || isNaN(limitValue)) throw {'status':400, 'message':'Limit values must be numbers.'};
      offsetValue = offset;
      topValue = limitValue;
    }

    /**
     * Always include handymanInfo where the handyman's status is 'Approved'.
     * If a specific handyman_id is provided, filter the results to only that handyman.
     * If the select parameter is provided (e.g., the caller only wants specific handyman fields),
     * then do not include reviewComments to optimize the query and reduce unnecessary joins.
     * If select is not provided, include associated `reviewComments` for each handyman.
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
     * Filtering by handyman fields and license status using `whereClause`
     * Conditional field selection using attributes
     * Sorting based on one or more fields using order
     * Including related handyman and optionally their review comments using include
     * offset defines how many records to skip before starting to return results.
     * limit defines the maximum number of records to return.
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
