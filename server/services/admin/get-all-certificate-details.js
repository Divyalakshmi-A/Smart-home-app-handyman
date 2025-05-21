const {Op, fn, col, where} = require('sequelize');

const model = require('../../models/db-connection');

/**
 * Get all certificate details with filtering, sorting, and field selection options.
 *
 * @param {Object} query - Query parameters for filtering and pagination.
 * @param {string} [query.status] - Filter by reviewed_status ('Pending', 'Approved', etc.).
 * @param {string} [query.search] - Search term to filter by handyman details or handyman_id.
 * @param {string} [query.select] - JSON stringified array of handyman fields to select.
 * @param {string} [query.sort] - JSON stringified array of sort instructions: [[field, 'ASC'|'DESC']].
 * @param {string} [query.limit] - JSON stringified array [offset, limit] for pagination.
 * @param {string|number} [query.handyman_id] - Optional handyman ID to filter by.
 *
 * @returns {Promise<Object>} - Handyman or certificate details based on query.
 *
 * @throws {Error} - Throws error on invalid query params or DB failure.
 */
const getAllCertificateDetails = async (query) => {
  try {
  // Initializing the database models
    const db = await model.initializeModels();

    const {limit, sort, select, handyman_id} = query;

    // Initialize variables
    let whereClause = {};
    let order = [['certificate_id', 'ASC']];
    let topValue = null;
    let offsetValue = 0;

    // Default handyman attributes
    let handymanAttributes = ['email_id', 'first_name', 'last_name', 'business_name', 'contact_number', 'profile_picture_path', 'type', 'alternate_contact_number', 'year_of_experience', 'referral_code'];

    // Certificate table attributes
    let attributes = [
      'handyman_id',
      'certificate_id',
      'certification_type_id',
      'certification_number',
      'certificate_issued_date',
      'certificate_expiry_date',
      'certificate_file_path',
      'reviewed_status',
      'rejection_comment',
      'createdAt',
      'updatedAt'
    ];

    const validSortElement = ['certificate_id', 'createdAt', 'updatedAt', 'handyman_id'];
    const validSelectableElement = ['email_id', 'first_name', 'last_name', 'business_name', 'handyman_id', 'type'];

    // Filter: Reviewed status (e.g., Approved)
    if (query?.status) whereClause.reviewed_status = query?.status;

    // Search filter for handyman fields or handyman_id
    if (query?.search) {
      const searchValue = query.search.toString().toLowerCase();
      const isNumeric  = !isNaN(query.search);

      // Build the OR conditions
      whereClause[Op.or] = [
        // Exact match on numeric handyman_id
        isNumeric && {'handyman_id':query.search},

        // Case‑insensitive matches on handyman string fields
        where(fn('LOWER', col('handyman.email_id')),      'LIKE', `%${searchValue}%`),
        where(fn('LOWER', col('handyman.first_name')),    'LIKE', `%${searchValue}%`),
        where(fn('LOWER', col('handyman.last_name')),     'LIKE', `%${searchValue}%`),
        where(fn('LOWER', col('handyman.business_name')), 'LIKE', `%${searchValue}%`)
      ].filter(Boolean);
    }

    // Select specific handyman fields
    if (select) {
      const parsedSelect = JSON.parse(select);
      parsedSelect.forEach((field) => {
        if (!validSelectableElement.includes(field)) {
          const err = new Error('Invalid select field.');
          err.status = 400;
          err.name = 'GetAllCertificateDetailsError';
          throw err;
        }
      });
      handymanAttributes = parsedSelect;
    }

    // Sort query (e.g., [['createdAt', 'DESC']])
    if (sort) {
      const parsedSort = JSON.parse(sort);
      parsedSort.forEach((field) => {
        if (!field[0] || !validSortElement.includes(field[0]) || !field[1]) {
          const err = new Error('Invalid sort field.');
          err.status = 400;
          err.name = 'GetAllCertificateDetailsError';
          throw err;
        }
      });
      order = parsedSort.map(([key, direction]) => [key, direction]);
    }

    // Limit query with offset 
    if (limit) {
      const [offset, limitValue] = JSON.parse(limit).map(Number);
      if (isNaN(offset) || isNaN(limitValue)) {
        const err = new Error('Limit values must be numbers.');
        err.status = 400;
        err.name = 'GetAllCertificateDetailsError';
        throw err;
      }
      offsetValue = offset;
      topValue = limitValue;
    }

    // Include relationships with handyman and optionally review comments
    const include= [
      {
        'model':db.handymanInfo,
        'as':'handyman',
        'required':true,
        'where':{'status':'Approved', ...(handyman_id && {handyman_id})},
        'attributes':handymanAttributes,
        'include':select ? [] : [
          {
            'model':db.reviewComments,
            'as':'reviewComments',
            'required':false,
            'where':{'type':'Certificate'},
            'attributes':[
              'review_id',
              'comment',
              'type',
              'resubmitted_at',
              'createdAt',
              'updatedAt'
            ]
          }
        ]
      },
      {
        'model':db.certificationType,          
        'as':'certificationType',             
        'required':false,
        'attributes':['certification_type']              
      }
    ];

    // Fetch certificate records with filters
    const certificates = await db.handymanCertificate.findAll({
      'where':whereClause,
      ...(attributes && {attributes}),
      'order':order,
      'offset':offsetValue,
      'limit':topValue,
      include
    });

    // Return handyman info if select is used, else full certificate details
    if (select) {
      const handymanDetails = certificates
        .map((certificate) => certificate.handyman)
        .filter((handyman) => handyman !== null);      
      return {'Handyman details':handymanDetails};
    }

    // Loop through each certificate in the result set
    for (const certificate of certificates) {
      const handyman = certificate.handyman;

      // Check if the handyman has more than one review comment
      if (handyman?.reviewComments?.length > 1) 
        // Sort the reviewComments array in ascending order of review_id
        handyman.reviewComments.sort((firstReview, secondReview) => firstReview.review_id - secondReview.review_id);    
    }

    return {'Certificate details':certificates};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {getAllCertificateDetails};