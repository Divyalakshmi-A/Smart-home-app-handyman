const model = require('../../models/db-connection');
const QueryStream = require('pg-query-stream');

/**
 * Fetches handyman booking details by handyman ID using streaming for efficient data retrieval.
 * @param {number} handyman_id - The ID of the handyman.
 * @returns {Promise<Object>} - A promise resolving to an object containing handyman service request details.
 */
const getAllServiceRequest = async (handyman_id) => {
  try {
    const db = await model.initializeModels();

    // Get raw database connection from Sequelize
    const sequelize = db.sequelize;
    const client = await sequelize.connectionManager.getConnection();

    /**
     * Define the SQL query with streaming
     * Query to get all the service request for the handyman.
     * pg-query-stream allows for efficient, memory-conscious streaming of query results.
     */
    const query = new QueryStream(
      `SELECT
        b.booking_id, b.user_id,b.address_line1,b.address_line2,b.address_city,
        b.country,b.zip_code,b.contact_number,b.alternate_contact_number,
        b.service_date,b.service_time,b.status,b.description,
        u.first_name,u.last_name,
        array_agg(DISTINCT sc.category) AS service_names
      FROM booking b
      LEFT JOIN "user_info" u ON b.user_id = u.user_id
      LEFT JOIN booked_services bs ON b.booking_id = bs.booking_id
      LEFT JOIN handyman_services hs ON bs.service_id = hs.service_id
      LEFT JOIN service_category sc ON hs.category_id = sc.category_id
      WHERE b.handyman_id = $1
        AND b.status = 'Pending'
        AND hs.handyman_id = $1
      GROUP BY b.booking_id, b.user_id, u.first_name, u.last_name; `,
      [handyman_id]
    );

    return new Promise((resolve, reject) => {
      // Execute the streaming query
      const stream = client.query(query);
      let serviceRequestDetails = [];

      // Collect data as it streams
      stream.on('data', (row) => {
        serviceRequestDetails.push({
          'booking_id':row.booking_id,
          'user_id':row.user_id,
          'user_name':`${row.first_name || ''} ${row.last_name || ''}`.trim() || 'N/A',
          'description':row.description,
          'address_line1':row.address_line1 || 'N/A',
          'address_line2':row.address_line2 || 'N/A',
          'address_city':row.address_city || 'N/A',
          'country':row.country || 'N/A',
          'zip_code':row.zip_code || 'N/A',
          'contact_number':row.contact_number || 'N/A',
          'alternate_contact_number':row.alternate_contact_number || 'N/A',
          'service_time':row.service_time || 'N/A',
          'service_date':row.service_date || 'N/A',
          'service_names':row.service_names || []
        });
      });

      // When streaming ends, resolve the promise with the results
      stream.on('end', async () => {
        await sequelize.connectionManager.releaseConnection(client);
        resolve({'serviceRequestDetails':serviceRequestDetails});
      });

      // Handle errors during streaming
      stream.on('error', async (err) => {
        await sequelize.connectionManager.releaseConnection(client);
        reject({'status':400, 'error':`Error streaming data: ${err.message}`});
      });
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error to get all the request service for handyman:', error);
    throw error;
  }
};

module.exports = {getAllServiceRequest};