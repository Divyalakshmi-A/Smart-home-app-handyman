/**
 * Get payment method stats for the last 3 months.
 * Includes all months and methods even if count is 0.
 */
const getPaymentMethodStatsForLastThreeMonths = async (db) => {
  const result = await db.sequelize.query(
    `
    WITH last_three_months AS (
      SELECT 
        TO_CHAR(DATE_TRUNC('month', CURRENT_DATE) - (i * INTERVAL '1 month'), 'Mon YYYY') AS month_label,
        DATE_TRUNC('month', CURRENT_DATE) - (i * INTERVAL '1 month') AS month_start
      FROM generate_series(0, 2) AS t(i)
    ),
    payment_methods AS (
      SELECT unnest(ARRAY['IN_APP', 'IN_HAND']) AS payment_method
    ),
    payment_counts AS (
      SELECT
        TO_CHAR(DATE_TRUNC('month', i."createdAt"), 'Mon YYYY') AS month,
        pd.payment_method::text AS payment_method,
        COUNT(*) AS count
      FROM booking b
      JOIN invoice_details i ON b.booking_id = i.booking_id
      JOIN payment_details pd ON pd.invoice_id = i.invoice_id
      WHERE i."createdAt" >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '3 months'
        AND i.payment_status = 'Paid'
      GROUP BY month, pd.payment_method::text
    ),
    final_stats AS (
      SELECT 
        ltm.month_label AS month,
        pm.payment_method,
        COALESCE(pc.count, 0) AS count
      FROM last_three_months ltm
      CROSS JOIN payment_methods pm
      LEFT JOIN payment_counts pc 
        ON pc.month = ltm.month_label AND pc.payment_method = pm.payment_method
    )
    SELECT 
      month,
      jsonb_object_agg(payment_method, count) AS methods
    FROM final_stats
    GROUP BY month
    `,
    {
      'type':db.Sequelize.QueryTypes.SELECT,
      'raw':true
    }
  );

  const formatted = result.map(row => ({
    'month':row.month,
    ...row.methods
  }));

  return {
    'paymentMethodStatsForLastThreeMonth':formatted
  };
};

/**
 * Get booking status count for current month.
 */
const getBookingStatusStatsForCurrentMonth = async (db) => {
  const result = await db.sequelize.query(
    `
    SELECT
      booking_status,
      COUNT(*) AS count
    FROM booking
    WHERE DATE_TRUNC('month', "createdAt") = DATE_TRUNC('month', CURRENT_DATE)
    GROUP BY booking_status;
    `,
    {
      'type':db.Sequelize.QueryTypes.SELECT,
      'raw':true
    }
  );

  return {
    'bookingStatusForCurrentMonth':result.map(row => ({
      'status':row.booking_status,
      'count':parseInt(row.count)
    }))
  };
};

module.exports = {
  getPaymentMethodStatsForLastThreeMonths,
  getBookingStatusStatsForCurrentMonth
};
