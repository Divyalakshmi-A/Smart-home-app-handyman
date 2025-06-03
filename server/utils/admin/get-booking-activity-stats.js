const getPaymentMethodStatsForLastThreeMonths = async (db) => {
  try {
    const result = await db.sequelize.query(
      `WITH paid_invoices_with_methods AS (
        SELECT 
          TO_CHAR(DATE_TRUNC('month', i."createdAt"), 'Mon YYYY') AS month,
          p.payment_method,
          COUNT(*) AS count
        FROM invoice_details i
        INNER JOIN booking b ON b.booking_id = i.booking_id
        INNER JOIN payment_details p ON p.invoice_id = i.invoice_id
        WHERE i.payment_status = 'Paid'
          AND i."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        GROUP BY month, p.payment_method
      )
      SELECT 
        month,
        jsonb_object_agg(payment_method, count) AS payment_counts
      FROM paid_invoices_with_methods
      GROUP BY month
      ORDER BY TO_DATE(month, 'Mon YYYY');`,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    // Format response
    return result.map(row => ({
      'month':row.month,
      ...row.payment_counts
    }));
  } catch (error) {
    console.error('Error fetching payment method stats:', error);
    throw error;
  }
};

const getBookingStatusStatsForCurrentMonth = async (db) => {
  try {
    const result = await db.sequelize.query(
      `WITH current_month_booking_status AS (
        SELECT 
          b.booking_status,
          COUNT(*) AS count
        FROM booking b
        WHERE DATE_TRUNC('month', b."createdAt") = DATE_TRUNC('month', CURRENT_DATE)
        GROUP BY b.booking_status
      )
      SELECT * FROM current_month_booking_status;`,
      {
        'type':db.Sequelize.QueryTypes.SELECT,
        'raw':true
      }
    );

    return result.map(row => ({
      'status':row.status,
      'count':parseInt(row.count)
    }));
  } catch (error) {
    console.error('Error fetching booking status stats:', error);
    throw error;
  }
};

module.exports = {getBookingStatusStatsForCurrentMonth, getPaymentMethodStatsForLastThreeMonths};