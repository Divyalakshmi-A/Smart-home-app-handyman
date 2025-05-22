const {Op} = require('sequelize');
const QueryStream = require('pg-query-stream');
const dbModel = require('../../models/db-connection');

/**
 * Get all license details with streaming support.
 *
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {string} filter - A search keyword to filter licenses by email_id, first_name, last_name, or business_name.
 * @param {string} sort - Sorting instructions in JSON format.
 * @param {string} status - Status of the license (e.g., "Pending", "Reviewed", "Approved", "Rejected").
 * @returns {Promise<Object>} - Streamed license details.
 */
const getAllLicenseDetails = async (filter, sort, status) => {
  try {
    // Initialize models and get the raw database connection
    const db = await dbModel.initializeModels();
    const sequelize = db.sequelize;
    const client = await sequelize.connectionManager.getConnection();

    let searchClause = '';

    if (!client) {
      throw new Error('Database connection error');
    }

    // Default sorting
    const validSortFields = ['license_id', 'createdAt', 'updatedAt'];
    const order = sort ? JSON.parse(sort) : [['createdAt', 'ASC']];

    // Validate and build the ORDER BY clause
    const orderClause = order
      .filter(([key]) => validSortFields.includes(key))
      .map(([key, direction]) => `${key} ${direction}`)
      .join(', ');

    // Build WHERE clause and replacements
    searchClause = 'WHERE hi.status = $1';
    const replacements = ['Approved'];

    
    if (status) {
      searchClause += `AND hc.reviewed_status =  $${replacements.length + 1}`;
      replacements.push(status);
    }

    if (filter) {
      const searchValue = filter.toString().toLowerCase();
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

    return new Promise((resolve, reject) => {
    // Define the SQL query with streaming
      const query = new QueryStream(
        `SELECT
  hc.handyman_id, hc.license_id, hc.license_type_id,
  hc.license_number, hc.license_issued_date,
  hc.license_expiry_date, hc.license_file_path,
  hc.reviewed_status, hc.rejection_comment,
  hc."createdAt", hc."updatedAt",

  hi.email_id, hi.first_name, hi.last_name, hi.business_name,
  hi.contact_number, hi.profile_picture_path, hi.type,
  hi.alternate_contact_number, hi.year_of_experience, hi.referral_code,

  lt.license_type,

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
INNER JOIN handyman_info hi ON hc.handyman_id = hi.handyman_id AND hi.status = 'Approved'
INNER JOIN license_type lt ON hc.license_type_id = lt.license_type_id
LEFT JOIN review_comments rc ON hi.handyman_id = rc.handyman_id AND rc.type = 'License'

WHERE hi.status = 'Approved' ${searchClause}
GROUP BY 
  hc.handyman_id, hc.license_id, hc.license_type_id,
  hc.license_number, hc.license_issued_date,
  hc.license_expiry_date, hc.license_file_path,
  hc.reviewed_status, hc.rejection_comment,
  hc."createdAt", hc."updatedAt",
  hi.email_id, hi.first_name, hi.last_name, hi.business_name,
  hi.contact_number, hi.profile_picture_path, hi.type,
  hi.alternate_contact_number, hi.year_of_experience, hi.referral_code,
  lt.license_type

ORDER BY ${orderClause}
      `,
        replacements
      );

      // Execute the streaming query
      const stream = client.query(query);
      const licenseDetails = [];

      // Collect data as it streams
      stream.on('data', (row) => {
      // Sort review_comments by review_id if needed
        if (row.review_comments?.length > 1) {
          row.review_comments.sort((a, b) => a.review_id - b.review_id);
        }
        licenseDetails.push(row);
      });

      // When streaming ends, release the database connection and resolve the promise
      stream.on('end', async () => {
        await sequelize.connectionManager.releaseConnection(client);
        resolve({'License details':licenseDetails.length > 0 ? licenseDetails : null});
      });

      // Handle errors during streaming
      stream.on('error', async (err) => {
        await sequelize.connectionManager.releaseConnection(client);
        reject({'status':400, 'error':`Error streaming data: ${err.message}`});
      });
    });
   
  } catch (error) {
    console.error('Error fetching license details:', error);
    throw error;
  }
};

module.exports = {getAllLicenseDetails};
