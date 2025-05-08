const {Op} = require('sequelize');
const model = require('../../models/db-connection');

/**
 * Get handyman information along with their associated certificate and review comments.
 * If no query is added, get all handyman data.
 * If query is added, then get data based on:
 * - Top: (/?top=100 - gets the first 100 data)
 * - Sort: (/?sort=["handyman_id", "ASC"] - sort according to the given element)
 * - Search(filter): (/?search="joe" - search similar value from multiple elements)
 * - Status: (?/status=["Pending"] - filter option to get data based on the provided status)
 * - Limit: (/?limit=["0", "20"] - gets data between given values from 0 to 20)
 * - Select: (/?select=["email_id", "handyman_id", "first_name", "last_name", "business_name"])
 * Multiple options can be stacked on each other to get desired data:
 * Example: (/?status=["Pending"]&select=["email_id", "handyman_id", "first_name", "last_name"])
 * 
 * @param {Object} query - Query parameters
 * @returns {Promise<Object>} handyman data with certificates and review comments
 * @throws {Error} Handyman not found or wrong query syntax error
 */
const getHandymanInfoService = async (query) => {
  try {
    // Initializing model
    const db = await model.initializeModels();

    // Object to hold where conditions (where)
    let whereClause = {};

    // Array that holds sorting elements (order)
    let sort = [['handyman_id', 'ASC']];

    // Top value
    let topValue = null;
    let offSetValue = null;

    // Array that holds attributes of element names (attribute)
    let attributes = undefined;
    
    // Acceptable value for select & sort
    const inValidSelectableElement = [
      'password', 'profile_picture_path'
    ];

    // Acceptable value for select & sort (you can add more handyman-related fields if needed)
    const validSortElement = [
      'handyman_id', 'email_id', 'first_name', 'last_name', 'business_name', 'status'
    ];
     
    // Always enforce status === "Approved"
    whereClause.status = 'Approved';

    if (query?.handyman_id) whereClause.handyman_id = query.handyman_id.toString();

    /**
     * Dynamic where query condition for search
     * - If the value is number full number needs to be provided
     * - If the value is string the using like method get similar value from elements
     */
    if (query?.search) {
      const isNumeric = !isNaN(query?.search);

      // Initialize "or" array for multiple fields search
      whereClause[Op.or] = [];

      if (isNumeric) {
        whereClause[Op.or].push({'handyman_id':query.search});
      } else {
        whereClause[Op.or].push(
          {'first_name':{[Op.like]:`%${query?.search}%`}},
          {'last_name':{[Op.like]:`%${query?.search}%`}},
          {'email_id':{[Op.like]:`%${query?.search}%`}},
          {'handyman_id':{[Op.like]:`%${query?.search}%`}}
        );
      }
    }

    // Handle top value query parameter
    if (query?.top) {
      const parsedTop = Number(query?.top);
      if (isNaN(parsedTop)) {
        throw new Error('Top value must be a number.');
      }
      topValue = parsedTop;
    }

    // Handle limit and offset values
    if (query?.limit) {
      const parsedLimit = JSON.parse(query?.limit);
      const parsedOffSetValue = Number(parsedLimit[0]);
      const parsedLimitValue = Number(parsedLimit[1]);
      if (isNaN(parsedOffSetValue) || isNaN(parsedLimitValue)) {
        throw new Error('Limit values must be numbers.');
      }
      offSetValue = parsedOffSetValue;
      topValue = parsedLimitValue;
    }

    // Handle select fields filter
    if (query?.select) {
      const parsedSelect = JSON.parse(query?.select);
      parsedSelect.map((element) => {
        if (inValidSelectableElement.includes(element)) {
          const invalidValueError = new Error('Invalid element (search).');
          invalidValueError.status = 400;
          invalidValueError.name = 'GetHandymanInfoServiceError';
          throw invalidValueError;
        }
      });
      attributes = parsedSelect;
    }

    // Handle sort query parameter
    if (query?.sort) {
      const parsedSort = JSON.parse(query?.sort);
      parsedSort.forEach((value) => {
        if (!value[0] || !validSortElement.includes(value[0]) || !value[1]) {
          throw new Error('Invalid sort element.');
        }
      });

      sort = parsedSort.map((value) => [value[0], value[1]]);
    }

    // Query the database for handyman information along with associated certificates and review comments
    const handymanData = await db.handymanInfo.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),
      'order':sort,
      'offset':offSetValue,
      'limit':topValue,
      'include':[
        {
          'model':db.handymanCertificate,
          'as':'certificates',
          'required':false
        },
        {
          'model':db.reviewComments,
          'as':'reviewComments',
          'required':false
        }
      ]
    });

    return {'handyman_info':handymanData};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {getHandymanInfoService};
