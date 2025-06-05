const {sequelize} = require('../../models/db-connection');

/**
 * The query uses JSON aggregation for nested data and returns a single structured object
 * representing the handyman’s complete profile.
 *
 * @async
 * @function getSpecificHandymanDetailsQuery
 * @param {number} handyman_id - Unique identifier of the handyman to retrieve.
 * @returns {Promise<Object|null>} A promise that resolves to an object containing detailed handyman info, or `null` if no handyman is found.
 * @throws {Error} If the database query fails or an unexpected error occurs.
 */
const getSpecificHandymanDetailsQuery = async (handyman_id) => {
  try {

    /** 
     * This query retrieves detailed information about a specific handyman based on the provided `handyman_id`. 
     * It includes personal info, addresses, language proficiencies, identity documents, and services along with related pricing data. 
     * Additionally, it fetches nested JSON data for certificates, portfolios, reviews, licenses, and other attributes.
     */
    const query = `SELECT 
  hi.handyman_id,
  hi.first_name,
  hi.last_name,
  hi.email_id,
  hi.contact_number,
  hi.alternate_contact_number,
  hi.status,
  hi.about_me,
  hi.referral_code,
  hi.profile_picture_path,
  hi.year_of_experience,
  hi.type,
  hi.business_name,
  hi.business_type,
  hi."createdAt",
  hi."updatedAt",

  -- Addresses
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'address_id', ha.address_id,
      'address_line1', ha.address_line1,
      'address_line2', ha.address_line2,
      'state', ha.state,
      'city', ha.city,
      'postal_code', ha.postal_code,
      'country', ha.country,
      'land_mark', ha.land_mark
    ))
    FROM handyman_address ha
    WHERE ha.handyman_id = hi.handyman_id
  ), '[]'::json) AS addresses,

  -- Language Proficiency
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'handyman_language_id', hl.handyman_language_id,
      'language', hl.language
    ))
    FROM handyman_language_proficiency hl
    WHERE hl.handyman_id = hi.handyman_id
  ), '[]'::json) AS languageProficiencies,

  -- Identity Details
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'identity_id', hid.identity_id,
      'identity_number', hid.identity_number,
      'identity_type_id', hid.identity_type_id,
      'issued_date', hid.issued_date,
      'expiry_date', hid.expiry_date,
      'file_path', hid.file_path,
      'identity_type', it.identity_type
    ))
    FROM handyman_identity_details hid
    LEFT JOIN identity_type it ON it.identity_type_id = hid.identity_type_id
    WHERE hid.handyman_id = hi.handyman_id
  ), '[]'::json) AS identityDetails,

-- Services with Pricing and Category Info
COALESCE((
  SELECT json_agg(jsonb_build_object(
    'service_id', hs.service_id,
    'category_id', hs.category_id,
    'is_active', hs.is_active,
    'category', sc.category,
    'file_path', sc.file_path,
    'handymanPricing', (
      SELECT jsonb_build_object(
        'price_id', hp.price_id,
        'base_charge', hp.base_charge,
        'base_charge_type', hp.base_charge_type
      )
      FROM handyman_pricing hp
      WHERE hp.service_id = hs.service_id
      LIMIT 1
    )
  ))
  FROM handyman_services hs
  LEFT JOIN service_category sc ON sc.category_id = hs.category_id
  WHERE hs.handyman_id = hi.handyman_id AND hs.is_active = true
), '[]'::json) AS services,


  -- Service Areas
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'service_area_id', hsa.service_area_id,
      'state', hsa.state,
      'city', hsa.city
    ))
    FROM handyman_service_area hsa
    WHERE hsa.handyman_id = hi.handyman_id
  ), '[]'::json) AS serviceAreas,

-- Review Comments
COALESCE((
  SELECT json_agg(jsonb_build_object(
    'review_id', rc.review_id,
    'comment', rc.comment,
    'type', rc.type,
    'createdAt', rc."createdAt",
    'updatedAt', rc."updatedAt",
    'resubmitted_at', rc.resubmitted_at
  ) ORDER BY rc.review_id ASC)
  FROM review_comments rc
  WHERE rc.handyman_id = hi.handyman_id
    AND rc.type = 'Profile'
), '[]'::json) AS reviewComments,

  -- Work Hours
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'work_id', wh.work_id,
      'day_of_week', wh.day_of_week,
      'start_time', wh.start_time,
      'end_time', wh.end_time,
      'is_available', wh.is_available
    ) ORDER BY 
      CASE wh.day_of_week
        WHEN 'Sunday' THEN 1
        WHEN 'Monday' THEN 2
        WHEN 'Tuesday' THEN 3
        WHEN 'Wednesday' THEN 4
        WHEN 'Thursday' THEN 5
        WHEN 'Friday' THEN 6
        WHEN 'Saturday' THEN 7
        ELSE 8
      END
  )
  FROM handyman_work_hours wh
  WHERE wh.handyman_id = hi.handyman_id
), '[]'::json) AS workHours,

  -- Certificates
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'certificate_id', hc.certificate_id,
      'certification_type_id', hc.certification_type_id,
      'certification_number', hc.certification_number,
      'certificate_issued_date', hc.certificate_issued_date,
      'certificate_expiry_date', hc.certificate_expiry_date,
      'certificate_file_path', hc.certificate_file_path,
      'reviewed_status', hc.reviewed_status
    ))
    FROM handyman_certificate hc
    WHERE hc.handyman_id = hi.handyman_id
  ), '[]'::json) AS certificates,

  -- Portfolio with media
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'portfolio_id', hp2.portfolio_id,
      'title', hp2.title,
      'description', hp2.description,
      'portfolio_media', (
        SELECT jsonb_agg(jsonb_build_object(
          'portfolio_media_id', pm.portfolio_media_id,
          'file_path', pm.file_path
        ))
        FROM handyman_portfolio_media pm
        WHERE pm.portfolio_id = hp2.portfolio_id
      )
    ))
    FROM handyman_portfolio hp2
    WHERE hp2.handyman_id = hi.handyman_id
  ), '[]'::json) AS portfolio,

  -- Insurances
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'insurance_id', hi2.insurance_id,
      'policy_number', hi2.policy_number,
      'insurance_type_id', hi2.insurance_type_id,
      'liability_proof_path', hi2.liability_proof_path,
      'issued_date', hi2.issued_date,
      'expiry_date', hi2.expiry_date,
      'is_verified', hi2.is_verified,
      'comment', hi2.comment
    ))
    FROM handyman_insurance hi2
    WHERE hi2.handyman_id = hi.handyman_id
  ), '[]'::json) AS insurances,

  -- Work Preference
  (
    SELECT jsonb_build_object(
      'work_preference_id', hwp.work_preference_id,
      'same_hours_every_day', hwp.same_hours_every_day,
      'same_hours_week_days', hwp.same_hours_week_days,
      'emergency_availability', hwp.emergency_availability
    )
    FROM handyman_work_preference hwp
    WHERE hwp.handyman_id = hi.handyman_id
    LIMIT 1
  ) AS workPreference,

  -- Licenses
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'license_id', hl2.license_id,
      'license_number', hl2.license_number,
      'license_type_id', hl2.license_type_id,
      'license_issued_date', hl2.license_issued_date,
      'license_expiry_date', hl2.license_expiry_date,
      'license_file_path', hl2.license_file_path,
      'reviewed_status', hl2.reviewed_status
    ))
    FROM handyman_license hl2
    WHERE hl2.handyman_id = hi.handyman_id
  ), '[]'::json) AS licenses

FROM handyman_info hi
WHERE hi.handyman_id = :handyman_id;
`;

    /**
     * Execute a raw SQL query using Sequelize to fetch detailed handyman information
     * The `query` variable contains the full SQL statement with placeholders (e.g., :handyman_id)
     * `replacements` provides the actual values to bind to the query's placeholders
     * `sequelize.QueryTypes.SELECT` specifies that this is a SELECT query and expects a result set
     * The result will be an array of rows; for a single handyman, we typically access the first item with handymanInfo[0]
     */
    const handymanInfo = await sequelize.query(query, {
      'replacements':{handyman_id},
      'type':sequelize.QueryTypes.SELECT
    });

    return handymanInfo[0];
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificHandymanDetailsQuery};
