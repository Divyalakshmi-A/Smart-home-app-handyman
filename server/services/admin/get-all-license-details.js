const QueryStream = require('pg-query-stream');

const dbModel = require('../../models/db-connection');

/**
 * Get all license details with associated handyman, license type, and review comments
 * @param {Object} query - Query parameters 
 * @param {string} query.search - Search query 
 * @param {Array} query.sort - Sort query
 * @param {string} query.status - Status query
 * @returns {Promise<Object>} - License details with associated handyman, license type, and review comments
 */
const getAllLicenseDetails = async (query) => {
  try {
    // Initialize models and get raw DB connection
    const db = await dbModel.initializeModels();
    const sequelize = db.sequelize;
    const client = await sequelize.connectionManager.getConnection();

    // Throw error if database connection fails
    if (!client) throw {'status':500, 'message':'Database connection error'};

    // Default sorting
    const sort = query.sort ? JSON.parse(query.sort) : [['license_id', 'ASC']];

    // Valid sort fields
    const validSortFields = ['license_id', 'createdAt', 'updatedAt', 'handyman_id'];

    // Validate and build ORDER BY clause
    const invalidFields = sort.filter(([fieldName]) => !validSortFields.includes(fieldName));

    // Throw error if any fields are invalid
    if (invalidFields.length > 0) throw {'status':400, 'message':'Invalid sort fields.'};

    // Build ORDER BY clause if all fields are valid
    const orderByClause = sort
      .map(([fieldName, direction]) => `hc."${fieldName}" ${direction}`)
      .join(', ');

    // Initialize WHERE clause and parameters
    let searchClause = '';

    /**
     * Initialize filter parameters
     * If search value is provided, add search conditions
     * If status is provided, add status condition
     * If handyman_id is provided, add handyman_id condition
     * Dynamic parameters are added to the filterParams array
     */
    const filterParams = [];

    /**
     * If search value is provided, check if it's a number or a string
     * If it's a number, search by handyman_id and email_id
     * If it's a string, search by email_id, first_name, last_name, or business_name
     * Lower case the search value and use LIKE operator for case-insensitive search
     * Then add the search conditions to the search clause and replace parameters
     */
    if (query.search) {
      const searchValue = query.search.toString().toLowerCase();
      const isNumeric = !isNaN(searchValue);
      let searchConditions = [];
    
      if (isNumeric) {
        searchConditions.push(`hc.handyman_id = $${filterParams.length + 1}`);
        filterParams.push(Number(searchValue));
        
        // Match part before @ in email_id
        searchConditions.push(`SPLIT_PART(LOWER(hi.email_id), '@', 1) = $${filterParams.length + 1}`);
        filterParams.push(searchValue);
      } else {
        searchConditions.push(
          `LOWER(hi.email_id) LIKE $${filterParams.length + 1}`,
          `LOWER(hi.first_name) LIKE $${filterParams.length + 2}`,
          `LOWER(hi.last_name) LIKE $${filterParams.length + 3}`,
          `LOWER(hi.business_name) LIKE $${filterParams.length + 4}`
        );
        filterParams.push(
          `%${searchValue}%`,
          `%${searchValue}%`,
          `%${searchValue}%`,
          `%${searchValue}%`
        );
      }
    
      searchClause += ` AND (${searchConditions.join(' OR ')})`;
    }
    
    /**
     * If status is provided, filter by reviewed_status
     * Then add the status condition to the search clause and replace parameters
     */
    if (query.status) {
      searchClause += ` AND hc.reviewed_status = $${filterParams.length + 1}`;
      filterParams.push(query.status);
    }

    /**
     * If handyman_id is provided, filter by handyman_id
     * Then add the handyman_id condition to the search clause and replace parameters
     */
    if (query.handyman_id) {
      searchClause += ` AND hi.handyman_id = $${filterParams.length + 1}`;
      filterParams.push(query.handyman_id);
    }

    /**
     * Executes a SQL query to retrieve license details for approved handymen.
     * The query joins handyman license, handyman info, license type, and review comments tables.
     * It supports dynamic WHERE and ORDER BY clauses based on input parameters.
     * Review comments are aggregated as a JSON array per license.
     * The results are streamed using QueryStream for efficient memory usage.
     * On each data event, review comments are sorted by review_id (if more than one).
     * Once the stream ends, the database connection is released and results are resolved.
     * In case of an error during streaming, the connection is released and an error is returned.
     * @returns {Promise<Object>} A promise that resolves with the license details or rejects with an error.
     */
    return new Promise((resolve, reject) => {
      const queryStream = new QueryStream(
        `
        SELECT
          hc.handyman_id, hc.license_id, hc.license_type_id,
          hc.license_number, hc.license_issued_date,
          hc.license_expiry_date, hc.license_file_path,
          hc.reviewed_status, hc.rejection_comment,
          hc."createdAt", hc."updatedAt",

          -- Handyman info
          hi.email_id, hi.first_name, hi.last_name, hi.business_name,
          hi.contact_number, hi.profile_picture_path, hi.type,
          hi.alternate_contact_number, hi.year_of_experience, hi.referral_code,

          -- License type
          lt.license_type,

          -- Aggregate review comments
          COALESCE(
            json_agg(
              DISTINCT jsonb_build_object(
                'review_id', rc.review_id,
                'comment', rc.comment,
                'type', rc.type,
                'resubmitted_at', rc.resubmitted_at,
                'createdAt', rc."createdAt",
                'updatedAt', rc."updatedAt"
              )
            ) FILTER (WHERE rc.review_id IS NOT NULL),
            '[]'
          ) AS review_comments

        FROM handyman_license hc
        INNER JOIN handyman_info hi ON hc.handyman_id = hi.handyman_id
        LEFT JOIN license_type lt ON hc.license_type_id = lt.license_type_id
        LEFT JOIN review_comments rc ON hc.handyman_id = rc.handyman_id AND rc.type = 'License'

        WHERE hi.status = 'Approved' ${searchClause}

        GROUP BY hc.handyman_id, hc.license_id, lt.license_type,
                 hi.email_id, hi.first_name, hi.last_name, hi.business_name,
                 hi.contact_number, hi.profile_picture_path, hi.type,
                 hi.alternate_contact_number, hi.year_of_experience, hi.referral_code

        ORDER BY ${orderByClause}
        `,
        filterParams
      );

      const stream = client.query(queryStream);
      const licenseDetails = [];
      
      /**
       * On each data event, review comments are sorted by review_id (if more than one).
       * Once the stream ends, the database connection is released and results are resolved.
       * In case of an error during streaming, the connection is released and an error is returned.
       */
      stream.on('data', (license) => {
        if (license.review_comments?.length > 1) {
          license.review_comments.sort((first_review, second_review) => first_review.review_id - second_review.review_id);
        }
        licenseDetails.push(license);
      });

      stream.on('end', async () => {
        await sequelize.connectionManager.releaseConnection(client);
        resolve({'licenseDetails':licenseDetails});
      });

      stream.on('error', async (err) => {
        await sequelize.connectionManager.releaseConnection(client);
        reject({'status':400, 'error':`Failed to retrieve license details: ${err.message}`});
      });
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching license details:', error);
    throw error;
  }
};

module.exports = {getAllLicenseDetails};
