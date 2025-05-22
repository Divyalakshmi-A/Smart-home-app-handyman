const model = require('../../models/db-connection');
const QueryStream = require('pg-query-stream');

/**
 * Get all certificate details with filtering, sorting, and field selection options using streaming.
 *
 * @param {Object} query - Query parameters 
 * @returns {Promise<Object>} - Streamed certificate details with associations.
 */
const getAllCertificateDetails = async (query) => {
  try {
    // Initializing the database models
    const db = await model.initializeModels();

    // Get raw database connection from Sequelize
    const sequelize = db.sequelize;
    const client = await sequelize.connectionManager.getConnection();

    // Check if the connection is valid
    if (!client) throw {'status':500, 'message':'Database connection error'};

    // Default sorting (fallback to certificate_id ascending)
    const sort = query.sort ? JSON.parse(query.sort) : [['certificate_id', 'ASC']];

    // Validate and build SQL ORDER BY clause
    const orderClause = sort
      .filter(([key]) => ['certificate_id', 'createdAt', 'updatedAt', 'handyman_id'].includes(key))
      .map(([key, direction]) => `${key} ${direction}`)
      .join(', ');

    // Dynamic WHERE conditions
    let searchClause = '';

    // Holds parameter values for safe SQL substitution
    const replacements = [];

    if (query.search) {
      const searchValue = query.search.toString().toLowerCase();
      const isNumeric = !isNaN(searchValue);
      let searchConditions = [];

      // Add handyman_id match if numeric
      if (isNumeric) {
        searchConditions.push(`hc.handyman_id = $${replacements.length + 1}`);
        replacements.push(Number(searchValue));
      }

      // Add LIKE searches on multiple fields
      searchConditions.push(
        `LOWER(hi.email_id) LIKE $${replacements.length + 1}`,
        `LOWER(hi.first_name) LIKE $${replacements.length + 2}`,
        `LOWER(hi.last_name) LIKE $${replacements.length + 3}`,
        `LOWER(hi.business_name) LIKE $${replacements.length + 4}`
      );
      replacements.push(`%${searchValue}%`, `%${searchValue}%`, `%${searchValue}%`, `%${searchValue}%`);

      searchClause = `AND (${searchConditions.join(' OR ')})`;
    }

    // Additional filtering by status
    if (query.status) {
      searchClause += ` AND hc.reviewed_status = $${replacements.length + 1}`;
      replacements.push(query.status);
    }

    // Additional filtering by handyman_id
    if (query.handyman_id) {
      searchClause += ` AND hi.handyman_id = $${replacements.length + 1}`;
      replacements.push(query.handyman_id);
    }

    return new Promise((resolve, reject) => {
      // Define the SQL query with streaming
      // Stream large query results instead of loading them all at once into memory
      const queryStream = new QueryStream(
        `
        SELECT
          hc.handyman_id, hc.certificate_id, hc.certification_type_id,
          hc.certification_number, hc.certificate_issued_date,
          hc.certificate_expiry_date, hc.certificate_file_path,
          hc.reviewed_status, hc.rejection_comment,
          hc."createdAt", hc."updatedAt",

          -- Handyman info
          hi.email_id, hi.first_name, hi.last_name, hi.business_name,
          hi.contact_number, hi.profile_picture_path, hi.type,
          hi.alternate_contact_number, hi.year_of_experience, hi.referral_code,

          -- Certification type
          ct.certification_type,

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

        FROM handyman_certificate hc
        INNER JOIN handyman_info hi ON hc.handyman_id = hi.handyman_id
        LEFT JOIN certification_type ct ON hc.certification_type_id = ct.certification_type_id
        LEFT JOIN review_comments rc ON hi.handyman_id = rc.handyman_id AND rc.type = 'Certificate'

        WHERE hi.status = 'Approved' ${searchClause}

        GROUP BY hc.handyman_id, hc.certificate_id, ct.certification_type,
                 hi.email_id, hi.first_name, hi.last_name, hi.business_name,
                 hi.contact_number, hi.profile_picture_path, hi.type,
                 hi.alternate_contact_number, hi.year_of_experience, hi.referral_code

        ORDER BY ${orderClause}
        `,
        replacements
      );

      // Execute the streaming query
      const stream = client.query(queryStream);
      const certificateDetails = [];

      // Collect data as it streams
      stream.on('data', (row) => {
        // Sort review_comments by review_id if needed
        if (row.review_comments?.length > 1) {
          row.review_comments.sort((a, b) => a.review_id - b.review_id);
        }
        certificateDetails.push(row);
      });

      // When streaming ends, release the database connection and resolve the promise
      stream.on('end', async () => {
        await sequelize.connectionManager.releaseConnection(client);
        resolve({'Certificate details':certificateDetails});
      });

      // Handle errors during streaming
      stream.on('error', async (err) => {
        await sequelize.connectionManager.releaseConnection(client);
        reject({'status':400, 'error':`Error streaming data: ${err.message}`});
      });
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching certificate details:', error);
    throw error;
  }
};

module.exports = {getAllCertificateDetails};