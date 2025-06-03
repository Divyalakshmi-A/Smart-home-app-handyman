const {Op, fn, col, where} = require('sequelize');

const model = require('../../models/db-connection');

/**
 * Get all handyman info from database.
 * If no query is added get all handyman data.
 * If query is added then get data based on :-
 * Example :-
 * - Top : (/?top=100 - gets first 100 data)
 * - Sort : (/?sort=["handyman_id","ASC"] - sort according to the given element)
 * - Search(filter) : (/?search="joe" - search similar value from multiple element)
 * - IsVerified : (?/isVerified=true - filter option to get data where isVerified is true/false)
 * - Status : (?/status=["Pending"] - filter option to get data based on provided status)
 * - Limit : (/?limit=["0","20"] - gets data between give value from 0 - to 20)
 * - Select : (/?select=["email_id"] - filter to get only provided elements data)
 * Multiple option can be stacked on each other to get desired data :-
 * Example :-
 * - (/?status=["Pending"]&select=["email_id", "handyman_id", "first_name"])
 * 
 * @param {Object} query 
 * @returns {Promise<Object>} handyman data
 * @throws {Error} Handyman not found or wrong query syntax error
 */
const getHandymanInfoService = async (query) => {
  try {
    
    // Initializing model
    const db = await model.initializeModels();

    // Object to hold where conditions (where)
    let whereClause = {};

    // Array that holds element (order)
    let sort = [['handyman_id', 'ASC']];

    // Top value
    let topValue = null;
    let offSetValue = null;

    // Array that holds attributes of elements name (attribute)
    let attributes = undefined;

    // Enum value for status
    const validStatus = ['Pending', 'Approved', 'Rejected', 'Reviewed'];

    // Acceptable value for select & sort
    const inValidSelectableElement = [
      'password', 'profile_picture_path'
    ];
    const validSortElement = [
      'email_id', 'handyman_id', 'first_name', 'last_name', 'year_of_experience', 'business_name', 'createdAt', 'updatedAt'
    ];

    /**
     * Dynamic where query condition for search
     * - If the value is number full number needs to be provided
     * - If the value is string the using like method get similar value from elements
     */
    if (query?.search){

      // Checking if the values is number
      const isNumeric = !isNaN(query?.search);

      // Initializing "or" array
      whereClause[Op.or] = [];

      if (isNumeric) {

        /**
         * Since "like" method is not recommended for numeric values
         * We are directly checking
         */
        whereClause[Op.or].push(
          {'handyman_id':query.search}
        );
      } else {

        /**
         * Using "like" method to check if the give value is available even if the value is partially give
         */
        const search = query?.search.toLowerCase();

        whereClause[Op.or].push(
          where(fn('LOWER', col('email_id')), {
            [Op.like]:`%${search}%`
          }),
          where(fn('LOWER', col('first_name')), {
            [Op.like]:`%${search}%`
          }),
          where(fn('LOWER', col('last_name')), {
            [Op.like]:`%${search}%`
          }),
          where(fn('LOWER', col('contact_number')), {
            [Op.like]:`%${search}%`
          }),
          where(fn('LOWER', col('alternate_contact_number')), {
            [Op.like]:`%${search}%`
          }),
          where(fn('LOWER', col('business_name')), {
            [Op.like]:`%${search}%`
          })
        );
      }
    }
    
    // Get value for the give number using limit
    if (query?.top) {
      const parsedTop = Number(query?.top);
      if (isNaN(parsedTop)){
        const invalidValueError = new Error('Top values must be in number.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
      topValue = parsedTop;
    }

    // Skip and Get value
    if (query?.limit) {
      const parsedLimit = JSON.parse(query?.limit);
      const parsedOffSetValue = Number(parsedLimit[0]);
      const parsedLimitValue = Number(parsedLimit[1]);
      if (isNaN(parsedOffSetValue) || isNaN(parsedLimitValue)) {
        const invalidValueError = new Error('limit[0] || limit[1] must be number.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
      offSetValue = parsedOffSetValue;
      topValue = parsedLimitValue;
    }

    // Get values with only is_verified as true
    if (query?.isVerified) {
      const parsedIsVerified = JSON.parse(query?.isVerified);
      if (typeof(parsedIsVerified) !== 'boolean'){
        const invalidValueError = new Error('Only true/false is allowed.');
        invalidValueError.status = 400;
        invalidValueError.name = 'GetHandymanInfoServiceError';
        throw invalidValueError;
      }
      whereClause.is_verified = parsedIsVerified;
    }

    // Get values with given status
    if (query?.status) {
      const parsedStatus = JSON.parse(query?.status); 
      parsedStatus.map((element) => {
        if (!validStatus.includes(element)) {
          const invalidValueError = new Error('Only valid status like Pending, Approved, Rejected and Reviewed are allowed.');
          invalidValueError.status = 400;
          invalidValueError.name = 'GetHandymanInfoServiceError';
          throw invalidValueError;
        }
      });
      whereClause.status = parsedStatus;
    }

    // Condition for attributes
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

    // Condition for order
    if (query?.sort) {
      const parsedSort = JSON.parse(query?.sort);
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

      sort = parsedSort.map((value) => {
        return [
          value[0],
          value[1]
        ];
      });
    }

    // Dynamic db query to get all handyman information from database
    const handymanData = await db.handymanInfo.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),
      'order':sort,
      'offset':offSetValue,
      'limit':topValue
    });

    return {'handyman_info':handymanData};
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfoService};