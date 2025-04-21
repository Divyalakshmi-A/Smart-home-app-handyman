/**
 * Fetches handyman booking details from the database.
 * @param {string} status - The status of the booking ("Pending" or "All").
 * @returns {Promise<Stream>} - A query stream for fetching service requests.
 */
const getAllServiceRequestQuery = (status) => {
  try {
    /**
     * SQL Query to fetch handyman service requests.
     * Retrieves booking details, user information, service categories, and handyman pricing.
     * Fetches invoice details (if available), including amount, tax, and total.
     * Includes a cost breakdown with descriptions and amounts.
     * Groups results by booking ID to prevent duplicate entries.
     */
    let query = `
      SELECT 
        b.booking_id, b.user_id, b.service_id, b.address_line1, b.address_line2, b.address_city,
        b.country, b.zip_code, b.contact_number, b.alternate_contact_number, b.service_date,
        b.booking_status, b.description, b.title, b.land_mark,
        u.first_name, u.last_name,
        hp.base_charge, hp.base_charge_type,
        array_agg(DISTINCT sc.category) AS service_names,
        COALESCE(i.invoice_id, NULL) AS invoice_id,
        COALESCE(i.duration, NULL) AS duration,
        COALESCE(i.price_per_hour, 0) AS price_per_hour,
        COALESCE(i.tax, 0) AS tax,
        COALESCE(i.total_amount, 0) AS total_amount,
        COALESCE(i.payment_status, NULL) AS payment_status,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object('total_cost', icb.total_cost,'item_name', icb.item_name, 'quantity', icb.quantity, 'unit_cost', icb.unit_cost)

          ) FILTER (WHERE icb.invoice_id IS NOT NULL),
          '[]'::json
        ) AS invoice_items
      FROM booking b
      LEFT JOIN "user_info" u ON b.user_id = u.user_id
      LEFT JOIN handyman_services hs ON b.service_id = hs.service_id
      LEFT JOIN service_category sc ON hs.category_id = sc.category_id
      LEFT JOIN handyman_pricing hp ON b.service_id = hp.service_id 
      LEFT JOIN invoice_details i ON b.booking_id = i.booking_id
      LEFT JOIN invoice_item icb ON i.invoice_id = icb.invoice_id
      WHERE hs.handyman_id = $1 AND hs.is_active=true`;

    /**
     * Applies a status filter:
     * If status is "Pending", only fetch bookings with status "Pending".
     * If status is "All", fetch all bookings except those with status "Pending".
     */
    if (status === 'Pending') {
      query += ' AND b.booking_status = $2';
    } else {
      query += ' AND b.booking_status != \'Pending\'';
    }

    query += `
    AND hs.handyman_id = $1
      GROUP BY 
        b.booking_id, b.user_id, b.service_id, b.address_line1, b.address_line2, b.address_city,
        b.country, b.zip_code, b.contact_number, b.alternate_contact_number,
        b.booking_status, b.description, b.title, b.land_mark,
        u.first_name, u.last_name,
        hp.base_charge, hp.base_charge_type,
        i.invoice_id, i.duration, i.price_per_hour, i.tax, i.total_amount, i.payment_status
      ORDER BY b.booking_id DESC;`;
      
    return query;
  } catch (err) {
    throw err;
  }
};

module.exports = {getAllServiceRequestQuery};