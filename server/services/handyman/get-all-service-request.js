const QueryStream = require('pg-query-stream');

const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/get-all-service-request-query'); 

/**
 * Fetches handyman booking details using streaming.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {string} status - The status of the booking ("Pending" or "All").
 * @returns {Promise<Object>} - A promise resolving to service request details.
 */
const getAllServiceRequest = async (handyman_id, status) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    const sequelize = db.sequelize;
    const client = await sequelize.connectionManager.getConnection();

    // Call this function to Get the SQL query for handyman
    const query = handyman.getAllServiceRequestQuery(status);

    //  Prepare query parameters based on the status filter
    const queryParams = status === 'Pending' ? [handyman_id, status] : [handyman_id];

    // Create a query stream for efficient data retrieval 
    const queryStream = new QueryStream(query, queryParams);

    return new Promise((resolve, reject) => {
      const stream = client.query(queryStream);
      let serviceRequestDetails = [];

      // Collect data as it streams
      stream.on('data', (row) => {
        serviceRequestDetails.push({
          'booking_id':row.booking_id,
          'user_id':row.user_id,
          'service_id':row.service_id,
          'user_name':`${row.first_name || ''} ${row.last_name || ''}`.trim() || 'N/A',
          'description':row.description,
          'title':row.title,
          'booking_status':row.booking_status,
          'address_line1':row.address_line1 || 'N/A',
          'address_line2':row.address_line2 || 'N/A',
          'address_city':row.address_city || 'N/A',
          'country':row.country || 'N/A',
          'zip_code':row.zip_code || 'N/A',
          'land_mark':row.land_mark || 'N/A',
          'contact_number':row.contact_number || 'N/A',
          'alternate_contact_number':row.alternate_contact_number || 'N/A',
          'service_date':row.service_date || 'N/A',
          'service_names':row.service_names || [],
          'handyman_pricing':row.base_charge || 0,
          'charge_type':row.base_charge_type || 'N/A',
          'invoice_details':row.invoice_id
            ? {
              'invoice_id':row.invoice_id,
              'duration':row.duration,
              'price_per_hour':row.price_per_hour,
              'tax':row.tax,
              'total_amount':row.total_amount,
              'payment_status':row.payment_status,
              'invoice_items':row.invoice_items || []
            }
            : []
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
    console.error('Error fetching service requests for handyman:', error);
    throw error;
  }
};

module.exports = {getAllServiceRequest};