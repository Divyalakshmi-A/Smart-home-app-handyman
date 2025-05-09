const dbModel = require('../../models/db-connection');
const {Op} = require('sequelize');

const getAllLicenseDetails = async (handyman_id, filterquery, selectquery, limit, top, sort) => {
  try {
    const db = await dbModel.initializeModels();

    let whereClause = {};

    // Sort default
    let order = [['handyman_id', 'ASC']];

    // Pagination values
    let topValue = null;
    let offsetValue = 0;

    // Select fields
    let attributes = undefined;

    // Valid selectable elements
    const validSelectableElement = ['email_id', 'first_name', 'last_name', 'business_name'];

    // 1. Handyman ID filter
    if (handyman_id) whereClause.handyman_id = handyman_id;

    // 2. Parse filterquery (expects a JSON string of fields to filter by)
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

    // 6. Final DB call
    const licenses = await db.handymanInfo.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),      
      'order':order,
      'limit':topValue,
      'offset':offsetValue,
      'include':[
        {
          'model':db.handymanLicense,
          'as':'licenses',
          'attributes':['license_number', 'license_issued_date', 'license_expiry_date', 'license_type_id', 'license_file_path', 'created_at', 'updated_at', 'reviewed_status']
          
        },
        {
          'model':db.reviewComments,
          'as':'reviewComments',
          'attributes':['comment', 'type', 'created_at', 'updated_at', 'resubmitted_at']
        }
      ]
    });

    return {'License details':licenses};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving license details', error);
    throw error;
  }
};

module.exports = {getAllLicenseDetails};
