const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');

const getAllLicensesDetails = async (handyman_id, filterquery, selectquery, limit, top, sort, status) => {
  try {
    // Initialize models
    const db = await dbModel.initializeModels();

    // If limit and top is provided then throw error
    if (limit && top) throw {'message':'This filtering is not supported', 'status':400};

    // Object to hold where conditions
    let whereClause = {};

    // Sort default
    let order = [['handyman_id', 'ASC']];

    // Pagination values
    let topValue = null;
    let offsetValue = 0;

    // Select fields
    let attributes = undefined;

    // Status
    let reviewed_status;

    // Enum value for status
    const validStatus = ['Pending', 'Approved', 'Rejected'];

    // Valid sort elements
    const validSortElement = [
      'handyman_id', 'created_at', 'updated_at'
    ];

    //  only approved handyman status can be fetched
    whereClause['status'] = 'Approved';

    /**
     * Valid status
     * Check if the given status include in validStatus array
     * Else throw error
     */
    if (status){
      if (validStatus.includes(status)){
        reviewed_status = status;
      } else {
        const invalidValueError = new Error('Invalid status.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
    }

    // Valid selectable elements
    const validSelectableElement = ['email_id', 'first_name', 'last_name', 'business_name'];

    // Handyman ID filter
    if (handyman_id) whereClause.handyman_id = handyman_id;

    /**
     * Parse filterquery (expects a JSON string of fields to filter by)
     * Check if the given filterquery is numeric or not
     * If numeric then filter by handyman_id
     * Else filter by email_id, first_name, last_name, business_name
     */
    if (filterquery) {
      
      const isNumeric = !isNaN(filterquery);
    
      whereClause[Op.or] = [];
    
      if (isNumeric) {
        whereClause[Op.or].push({
          'handyman_id':filterquery
        });
      } else {
        whereClause[Op.or].push(
          {'email_id':{[Op.like]:`%${filterquery}%`}},
          {'first_name':{[Op.like]:`%${filterquery}%`}},
          {'last_name':{[Op.like]:`%${filterquery}%`}},
          {'business_name':{[Op.like]:`%${filterquery}%`}}
        );
      }
    }
    
    /**
     * Parse selectquery (expects a JSON string of fields to select)
     * Check if the given selectquery is valid or not
     * Else throw error
     */
    if (selectquery) {
      const parsedSelect = JSON.parse(selectquery);
      parsedSelect.map((element) => {
        if (!validSelectableElement.includes(element)) {
          const invalidValueError = new Error('Invalid element (search).');
          invalidValueError.status = 400;
          invalidValueError.name = 'GetHandymanInfoServiceError';
          throw invalidValueError;
        }
      });
      attributes = parsedSelect;
    }

    /**
     * Parse limit (expects a JSON string of offset and top values)
     * Check if the given limit is valid or not
     * Else throw error
     */
    if (limit) {
      const parsedLimit = JSON.parse(limit);
      const parsedOffSetValue = Number(parsedLimit[0]);
      const parsedLimitValue = Number(parsedLimit[1]);
      if (isNaN(parsedOffSetValue) || isNaN(parsedLimitValue)) {
        const invalidValueError = new Error('limit[0] || limit[1] must be number.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
      offsetValue = parsedOffSetValue;
      topValue = parsedLimitValue;
    }

    /**
     * Parse top (expects a number)
     * Check if the given top is valid or not
     * Else throw error
     */
    if (top) {
      const parsedTop = Number(top);
      if (isNaN(parsedTop)){
        const invalidValueError = new Error('Top values must be in number.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
      topValue = parsedTop;
    }

    /**
     * Parse sort (expects a JSON string of fields to sort by)
     * Check if the given sort is valid or not
     * Else throw error
     */
    if (sort) {
      const parsedSort = JSON.parse(sort);
      parsedSort.map((value) => {
        if (
          !value[0]
          || !validSortElement.includes(value[0])
          || !value[1]
        ) {
          const invalidValueError = new Error('Invalid element (sort).');
          invalidValueError.status = 400;
          invalidValueError.name = 'GetHandymanInfoServiceError';
          throw invalidValueError;
        }
      });
      order = parsedSort.map((value) => {
        return [
          value[0],
          value[1]
        ];
      });
    }

    /**
     * Includes licenses and review comments
     * If status is true then include only reviewed licenses
     * Else include all licenses  
     * Select query is not empty the exclude all other attributes
     */
    let include = [
      {
        'model':db.handymanLicense,
        'as':'licenses',
        'required':false,
        'where':status
          ? {'reviewed_status':reviewed_status}
          : null,
        'attributes':selectquery ? [] : {'exclude':['handyman_id']}
      },
      {
        'model':db.reviewComments,
        'as':'reviewComments',
        'required':false,
        'attributes':selectquery ? [] : {'exclude':['handyman_id']}
      }
    ];

    // Fetch license details
    const licenses = await db.handymanInfo.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),      
      'order':order,
      'limit':topValue,
      'offset':offsetValue,
      'include':include
    });

    return {'License details':licenses && licenses.length > 0 ? licenses : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving license details', error);
    throw error;
  }
};

module.exports = {getAllLicensesDetails};
