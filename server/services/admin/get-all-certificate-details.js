// const {Op} = require('sequelize');

// const model = require('../../models/db-connection');

// /**
//  * Get certificate details along with associated handyman information and review comments.
//  * If no query is added, get all certificate data.
//  * If query is added, then get data based on:
//  * - Top: (/?top=100 - gets the first 100 certificates)
//  * - Sort: (/?sort=["certificate_id", "ASC"] - sort according to the given element)
//  * - Search(filter): (/?search="cert_001" - search similar value from multiple elements)
//  * - Status: (?/status=["Approved"] - filter option to get data based on the provided status)
//  * - Limit: (/?limit=["0", "20"] - gets data between given values from 0 to 20)
//  * - Select: (/?select=["certificate_id", "handyman_id", "reviewed_status", "issue_date"])
//  * Multiple options can be stacked on each other to get desired data:
//  * Example: (/?status=["Approved"]&select=["certificate_id", "handyman_id", "reviewed_status", "issue_date"])
//  * 
//  * @param {Object} query - Query parameters
//  * @returns {Promise<Object>} handyman data with certificates and review comments
//  * @throws {Error} Handyman not found or wrong query syntax error
//  */
// const getAllCertificateDetails = async (query) => {
//   try {
//     // Initializing model
//     const db = await model.initializeModels();

//     // Object to hold where conditions (where)
//     let whereClause = {};

//     // Array that holds sorting elements (order)
//     let sort = [['handyman_id', 'ASC']];

//     // Top value
//     let topValue = null;
//     let offSetValue = null;

//     // Enum value for status
//     const validStatus = ['Pending', 'Approved', 'Rejected', 'Reviewed'];

//     // Array that holds attributes of element names (attribute)
//     let attributes = ['handyman_id', 'first_name', 'last_name', 'status', 'profile_picture_path', 'type', 'contact_number', 'email_id', 'createdAt', 'updatedAt'];
    
//     // Acceptable value for select & sort
//     const invalidSelectedFields = ['password', 'profile_picture_path'];

//     // Acceptable value for select & sort (you can add more handyman-related fields if needed)
//     const validSortElement = ['handyman_id', 'createdAt', 'updatedAt'];
     
//     // Always enforce status === "Approved"
//     whereClause.status = 'Approved';

//     if (query?.handyman_id) whereClause.handyman_id = query.handyman_id.toString();

//     /**
//      * Dynamic where query condition for search
//      * - If the value is number full number needs to be provided
//      * - If the value is string the using like method get similar value from elements
//      */
//     if (query?.search) {
//       const isNumeric = !isNaN(query?.search);
    
//       whereClause[Op.or] = [];
    
//       // If the search query is numeric, include it as a filter for the handyman_id field in the whereClause.
//       if (isNumeric) whereClause[Op.or].push({'handyman_id':query.search});
    
//       // Always search by name/email using LIKE
//       whereClause[Op.or].push(
//         {'first_name':{[Op.like]:`%${query?.search}%`}},
//         {'last_name':{[Op.like]:`%${query?.search}%`}},
//         {'email_id':{[Op.like]:`%${query?.search}%`}}
//       );
//     }

//     // Prevent using both top and limit at the same time
//     if (query?.top && query?.limit) {
//       const conflictError = new Error('Top and limit cannot be used at the same time.');
//       conflictError.status = 400;
//       conflictError.name = 'GetAllCertificateError';
//       throw conflictError;
//     }
    
//     // Handle top value query parameter
//     if (query?.top) {
//       const parsedTop = Number(query?.top);
//       if (isNaN(parsedTop)) throw new Error('Top value must be a number.');
//       topValue = parsedTop;
//     }

//     // Handle limit and offset values
//     if (query?.limit) {
//       const parsedLimit = JSON.parse(query?.limit);
//       const parsedoffSetValue = Number(parsedLimit[0]);
//       const parsedLimitValue = Number(parsedLimit[1]);

//       // Validate that limit and offset values are numeric
//       if (isNaN(parsedoffSetValue) || isNaN(parsedLimitValue)) throw new Error('Limit values must be numbers.');
//       offSetValue = parsedoffSetValue;
//       topValue = parsedLimitValue;
//     }

//     // Handle select fields filter
//     const parsedSelect = query?.select ? JSON.parse(query.select) : [];
//     if (query?.select) {
//       parsedSelect.map((element) => {
//         if (invalidSelectedFields.includes(element)) {
//           const invalidValueError = new Error('Invalid field selected');
//           invalidValueError.status = 400;
//           invalidValueError.name = 'GetAllCertificateError';
//           throw invalidValueError;
//         }
//       });
//       attributes = parsedSelect;
//     }

//     // Handle sort query parameter
//     if (query?.sort) {
//       const parsedSort = JSON.parse(query?.sort);
//       parsedSort.forEach((value) => {
//         if (!value[0] || !validSortElement.includes(value[0]) || !value[1]) throw new Error('Invalid sort element.');
//       });

//       sort = parsedSort.map((value) => [value[0], value[1]]);
//     }

//     // Validate and parse status once
//     let parsedStatus = null;
//     if (query?.status) {
//       parsedStatus = JSON.parse(query.status);

//       // Validate status values
//       parsedStatus.forEach((element) => {
//         if (!validStatus.includes(element)) {
//           const invalidValueError = new Error('Only valid status like Pending, Approved, Rejected, and Reviewed are allowed.');
//           invalidValueError.status = 400;
//           invalidValueError.name = 'GetAllCertificateError';
//           throw invalidValueError;
//         }
//       });
//     }
    
//     const include = [
//       {
//         'model':db.handymanCertificate,
//         'as':'certificates',
//         'required':!!parsedStatus, 
//         'where':parsedStatus ? {'reviewed_status':{[Op.in]:parsedStatus}} : undefined,

//         // Exclude handyman_id from the response when not needed
//         'attributes':parsedSelect.length > 0 ? [] : {'exclude':['handyman_id']}
//       },
//       {
//         'model':db.reviewComments,
//         'as':'reviewComments',
//         'required':false,
        
//         // Exclude handyman_id from the response when not needed
//         'attributes':parsedSelect.length > 0 ? [] : {'exclude':['handyman_id']}
//       }
//     ];

//     // Query the database for handyman information along with associated certificates and review comments
//     const handymanDetail = await db.handymanInfo.findAll({
//       'where':whereClause,
//       ...(attributes && {attributes}),
//       'order':sort,
//       'offset':offSetValue,
//       'limit':topValue,
//       include
//     });
    
//     // If no handyman data is found after applying filters throw an error 
//     if (!handymanDetail || handymanDetail.length === 0) throw {'status':400, 'message':'No handyman found with the given filters.'};

//     return {'handyman_info':handymanDetail};
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.error(error);
//     throw error;
//   }
// };

// module.exports = {getAllCertificateDetails};

const {Op} = require('sequelize');
const model = require('../../models/db-connection');

const getAllCertificateDetails = async (query) => {
  try {
    const db = await model.initializeModels();

    let whereClause = {};
    let sort = [['createdAt', 'DESC']];
    let topValue = null;
    let offSetValue = null;
    let attributes = ['certificate_id', 'certification_type_id', 'certification_number', 'certificate_issued_date', 'certificate_expiry_date', 'certificate_file_path', 'reviewed_status', 'rejection_comment', 'createdAt', 'updatedAt'];

    const validStatus = ['Pending', 'Approved', 'Rejected', 'Reviewed'];

    const validSortElement = ['certificate_id', 'createdAt', 'updatedAt', 'handyman_id'];

    // Acceptable value for select & sort
    const invalidSelectedFields = ['rejection_comment', 'certificate_file_path'];

    // Status filter (on certificates)
    let parsedStatus = null;
    if (query?.status) {
      parsedStatus = JSON.parse(query.status);
      parsedStatus.forEach((status) => {
        if (!validStatus.includes(status)) throw new Error('Invalid status value');
      });
      whereClause.reviewed_status = {[Op.in]:parsedStatus};
    }

    // Search filter (on certificates)
    if (query?.search) {
      const search = query.search;
      const isNumeric = !isNaN(search);

      whereClause[Op.or] = [];
      if (isNumeric) {
        whereClause[Op.or].push({'certificate_id':search});
        whereClause[Op.or].push({'handyman_id':search});
      }
      whereClause[Op.or].push(
        {'certification_number':{[Op.like]:`%${search}%`}}
      );
    }

    // Handle select fields filter
    const parsedSelect = query?.select ? JSON.parse(query.select) : [];
    if (query?.select) {
      parsedSelect.map((element) => {
        if (invalidSelectedFields.includes(element)) {
          const invalidValueError = new Error('Invalid field selected');
          invalidValueError.status = 400;
          invalidValueError.name = 'GetAllCertificateError';
          throw invalidValueError;
        }
      });
      attributes = parsedSelect;
    }

    // Handle sort query parameter
    if (query?.sort) {
      const parsedSort = JSON.parse(query?.sort);
      parsedSort.forEach((value) => {
        if (!value[0] || !validSortElement.includes(value[0]) || !value[1]) throw new Error('Invalid sort element.');
      });

      sort = parsedSort.map((value) => [value[0], value[1]]);
    }

    // Top and limit (only one allowed)
    if (query?.top && query?.limit) {
      throw new Error('Top and limit cannot be used together');
    }

    // Handle top value query parameter
    if (query?.top) {
      const parsedTop = Number(query?.top);
      if (isNaN(parsedTop)) throw new Error('Top value must be a number.');
      topValue = parsedTop;
    }

    // Handle limit and offset values
    if (query?.limit) {
      const parsedLimit = JSON.parse(query?.limit);
      const parsedoffSetValue = Number(parsedLimit[0]);
      const parsedLimitValue = Number(parsedLimit[1]);

      // Validate that limit and offset values are numeric
      if (isNaN(parsedoffSetValue) || isNaN(parsedLimitValue)) throw new Error('Limit values must be numbers.');
      offSetValue = parsedoffSetValue;
      topValue = parsedLimitValue;
    }

    const include = [
      {
        'model':db.handymanInfo,
        'as':'handyman',
        'required':true,
        'where':{'status':'Approved'},
        'include':[
          {
            'model':db.reviewComments,
            'as':'reviewComments',
            'required':false,
            'attributes':[
              'review_id', 'comment', 'type', 'resubmitted_at', 'createdAt', 'updatedAt'
            ]
          }
        ]
      }
    ];

    // Main certificate query
    const certificates = await db.handymanCertificate.findAll({
      'where':whereClause,
      attributes,
      'order':sort,
      'offset':offSetValue,
      'limit':topValue,
      include 
    });

    return {certificates};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {getAllCertificateDetails};