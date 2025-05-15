const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');

const getAllLicensesDetails = async (handyman_id, filterquery, selectquery, limit, sort, status) => {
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
    if (filterquery) {
      const isNumeric = !isNaN(filterquery);
      whereClause[Op.or] = [];

      if (isNumeric) {
        whereClause[Op.or].push({'handyman_id':filterquery});
      } else {
        whereClause[Op.or].push(
          {'$handyman.email_id$':{[Op.like]:`%${filterquery}%`}},
          {'$handyman.first_name$':{[Op.like]:`%${filterquery}%`}},
          {'$handyman.last_name$':{[Op.like]:`%${filterquery}%`}},
          {'$handyman.business_name$':{[Op.like]:`%${filterquery}%`}}
        );
      }
    }

    /**
     * Select the handyman
     * Valid select: email_id, first_name, last_name, business_name
     * Throw error if invalid input is provided
     */
    if (selectquery) {
      const parsedSelect = JSON.parse(selectquery);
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
     * If selectquery is not provided, include review comments
     * If selectquery is provided, do not include review comments
     */
    const include = [
      {
        'model':db.handymanInfo,
        'as':'handyman',
        'required':true,
        'where':{'status':'Approved', ...(handyman_id && {handyman_id})},
        'attributes':handymanAttributes,
        'include':selectquery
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
     * If selectquery is provided, return only the handyman details provided in selectquery
     * Else, return all license details
     */
    if (selectquery) {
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
