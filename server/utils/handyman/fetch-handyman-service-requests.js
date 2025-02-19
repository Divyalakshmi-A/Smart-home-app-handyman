const model = require('../../models/db-connection');
const QueryStream = require('pg-query-stream');

/**
 * Fetches handyman booking details from the database.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {string} status - The status of the booking ("Pending" or "All").
 * @returns {Promise<Stream>} - A query stream for fetching service requests.
 */
const fetchHandymanServiceRequests = async (handyman_id, status) => {

  // Initialize database models
  const db = await model.initializeModels();
  
  const sequelize = db.sequelize;
  const client = await sequelize.connectionManager.getConnection();
  /**
   * SQL Query to fetch handyman service requests.
   * Retrieves booking details, user information, service categories, and handyman pricing.
   * Fetches invoice details (if available), including amount, tax, and total.
   * Includes a cost breakdown with descriptions and amounts.
   * Groups results by booking ID to prevent duplicate entries.
   */
  let query = `
    SELECT
      b.booking_id, b.user_id, b.address_line1, b.address_line2, b.address_city,
      b.country, b.zip_code, b.contact_number, b.alternate_contact_number,
      b.service_date, b.service_time, b.booking_status, b.payment_status, b.description,
      u.first_name, u.last_name,
      hp.base_charges, hp.base_charge_type,
      array_agg(DISTINCT sc.category) AS service_names,
      COALESCE(i.invoice_id, NULL) AS invoice_id,
      COALESCE(i.invoice_number, NULL) AS invoice_number,
      COALESCE(i.amount, 0) AS invoice_amount,
      COALESCE(i.tax, 0) AS invoice_tax, 
      COALESCE(i.total_amount, 0) AS invoice_total,
      COALESCE(
        json_agg(
          DISTINCT jsonb_build_object(
            'description', icb.description,
            'amount', icb.amount
          )
        ) FILTER (WHERE icb.invoice_id IS NOT NULL),
        '[]'::json
      ) AS cost_breakdown
    FROM booking b
    LEFT JOIN "user_info" u ON b.user_id = u.user_id
    LEFT JOIN booked_services bs ON b.booking_id = bs.booking_id
    LEFT JOIN handyman_services hs ON bs.service_id = hs.service_id
    LEFT JOIN service_category sc ON hs.category_id = sc.category_id
    LEFT JOIN handyman_pricing hp ON bs.service_id = hp.service_id AND hp.handyman_id = $1
    LEFT JOIN invoice_details i ON b.booking_id = i.booking_id
    LEFT JOIN invoice_cost_break_down icb ON i.invoice_id = icb.invoice_id
    WHERE b.handyman_id = $1`;

  /**
   * Applies a status filter:
   * If status is "Pending", only fetch bookings with status "Pending".
   * If status is "All", fetch all bookings except those with status "Pending".
   */
  if (status === 'Pending') {
    query += ' AND b.booking_status = $2';
  } else if (status === 'All') {
    query += ' AND b.booking_status != \'Pending\'';
  }

  query += `
      AND hs.handyman_id = $1
      GROUP BY b.booking_id, b.user_id, u.first_name, u.last_name, hp.base_charges, hp.base_charge_type, 
               i.invoice_id, i.invoice_number, i.amount, i.tax, i.total_amount;
  `;
  //  Prepare query parameters based on the status filter
  const queryParams = status === 'Pending' ? [handyman_id, status] : [handyman_id];

  // Create a query stream for efficient data retrieval 
  const queryStream = new QueryStream(query, queryParams);
  const stream = client.query(queryStream);

  return {stream, client, sequelize};
};

module.exports = {fetchHandymanServiceRequests};