const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/format-handyman-info');

/**
 * Get specific handyman with approved status details including Handyman info, identity, licenses, service, area, work hours, pricing, languages, portfolio, certifications, bank details ,insurances.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const getApprovedHandymanDetails = async (handyman_id) => {
  try {  
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Query to get the handyman details based on handyman_id, including various related entities such as address, identity, licenses, services, etc.
     * Uses multiple subqueries and JSON aggregations to return a fully structured and nested JSON response in a single DB call.
     * COALESCE ensures that if the aggregation result is NULL (i.e., no rows found), it defaults to an empty JSON array `[]`.
     * This prevents `null` in the final response.
     * jsonb_agg is used to aggregate multiple related rows (e.g., multiple licenses, services, or languages) into a JSON array.
     * Each element inside the array is built using jsonb_build_object to represent each item as a JSON object with named fields.
     */
    const handymanDetails = await db.sequelize.query(
      `SELECT 
        hi.first_name, 
        hi.last_name, 
        hi.email_id,
        hi.rejection_comment, 
        hi.contact_number, 
        hi.alternate_contact_number,
        hi.profile_picture_path, 
        hi.year_of_experience,
        hi.about_me,
        hi.status, 
        hi.business_name, 
        hi.business_type, 
        hi.referral_code,
        hi.type, 
       
        -- Address as single object
        (
          SELECT jsonb_build_object(
            'address_id', ha.address_id,
            'address_line1', ha.address_line1,
            'address_line2', ha.address_line2,
            'state', ha.state,
            'city', ha.city,
            'postal_code', ha.postal_code,
            'country', ha.country,
            'land_mark', ha.land_mark
          )
          FROM handyman_address ha 
          WHERE ha.handyman_id = hi.handyman_id
          LIMIT 1
        ) AS address_details,

       -- Identity as single object
        (
          SELECT jsonb_build_object(
            'identity_id', hid.identity_id,
            'identity_number', hid.identity_number,
            'issued_date', hid.issued_date,
            'expiry_date', hid.expiry_date,
            'file_path', hid.file_path,
            'identity_type_id', itm.identity_type_id,
            'identity_type', itm.identity_type
          )
          FROM handyman_identity_details hid
          LEFT JOIN identity_type itm ON hid.identity_type_id = itm.identity_type_id
          WHERE hid.handyman_id = hi.handyman_id
          LIMIT 1
        ) AS identity_details,

       -- License details
      COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'license_id', hl.license_id,
            'license_number', hl.license_number,
            'license_issued_date', hl.license_issued_date,
            'license_expiry_date', hl.license_expiry_date,
            'license_file_path', hl.license_file_path,
            'reviewed_status', hl.reviewed_status,
            'rejection_comment', hl.rejection_comment,
            'license_type_id', ltm.license_type_id,
            'license_type', ltm.license_type
          )
        )
        FROM handyman_license hl
        LEFT JOIN license_type ltm ON hl.license_type_id = ltm.license_type_id
        WHERE hl.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS licenses,

        -- Service Details
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'service_id', hs.service_id,
              'is_active', hs.is_active,
              'category_id', sc.category_id,
              'category', sc.category,
              'file_path', sc.file_path,
              'price_id', hp.price_id,
              'base_charge', hp.base_charge,
              'base_charge_type', hp.base_charge_type
            )
          )
          FROM handyman_services hs 
          LEFT JOIN service_category sc ON sc.category_id = hs.category_id
          LEFT JOIN handyman_pricing hp ON hp.service_id = hs.service_id
          WHERE hs.handyman_id = hi.handyman_id AND hs.is_active = true
        ), '[]'::jsonb) AS services,

        -- Service area details
       COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'service_area_id', hsa.service_area_id,
            'state', hsa.state,
            'city', hsa.city
          )
        )
        FROM handyman_service_area hsa
        WHERE hsa.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS service_areas,

        -- Language proficiency details
         COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'handyman_language_id', hlp.handyman_language_id,
            'language', hlp.language
          )
        )
        FROM handyman_language_proficiency hlp 
        WHERE hlp.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS language_proficiencies,

        -- Portfolio details

            COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'portfolio_id', p.portfolio_id,
              'title', p.title,
              'description', p.description,
              'media', COALESCE((
                SELECT jsonb_agg(
                  jsonb_build_object(
                    'portfolio_media_id', pm.portfolio_media_id,
                    'file_path', pm.file_path
                  )
                )
                FROM handyman_portfolio_media pm
                WHERE pm.portfolio_id = p.portfolio_id
              ), '[]'::jsonb)
            )
          )
          FROM (
            SELECT *
            FROM handyman_portfolio
            WHERE handyman_id = hi.handyman_id
            ORDER BY portfolio_id DESC
          ) p
        ), '[]'::jsonb) AS portfolio,

        -- Availability Details 
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'work_id', hwh.work_id,
              'handyman_id', hwh.handyman_id,
              'day_of_week', hwh.day_of_week,
              'start_time', hwh.start_time,
              'end_time', hwh.end_time,
              'is_available', hwh.is_available
            )
          )
          FROM handyman_work_hours hwh
          WHERE hwh.handyman_id = hi.handyman_id
        ), '[]'::jsonb) AS work_hours,

        -- CreditCard Details
        (
          SELECT jsonb_agg(
            jsonb_build_object(
            'is_available', ccd.is_available,
            'stripe_onboarding_status',ccd.stripe_onboarding_status
            )
          )
          FROM credit_card_details ccd
          WHERE ccd.handyman_id = hi.handyman_id
        ) AS credit_card_details,

      -- Certificate Details
        COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'certificate_id', hc.certificate_id,
              'certification_number', hc.certification_number,
              'certificate_issued_date', hc.certificate_issued_date,
              'certificate_expiry_date', hc.certificate_expiry_date,
              'certificate_file_path', hc.certificate_file_path,
              'reviewed_status', hc.reviewed_status,
              'rejection_comment', hc.rejection_comment,
              'certification_type_id', ctm.certification_type_id,
              'certification_type', ctm.certification_type
            )
          )
          FROM handyman_certificate hc
          LEFT JOIN certification_type ctm ON hc.certification_type_id = ctm.certification_type_id
          WHERE hc.handyman_id = hi.handyman_id
        ), '[]'::jsonb) AS certificates,

        -- Insurance Details
      COALESCE((
      SELECT jsonb_agg(
        jsonb_build_object(
          'insurance_id', hiu.insurance_id,
          'policy_number', hiu.policy_number,
          'insurance_type_id', hiu.insurance_type_id,
          'liability_proof_path', hiu.liability_proof_path,
          'issued_date', hiu.issued_date,
          'expiry_date', hiu.expiry_date,
          'is_verified', hiu.is_verified
        )
      )
      FROM handyman_insurance hiu
      WHERE hiu.handyman_id = hi.handyman_id
    ), '[]'::jsonb) AS insurances,

          -- Bank Details
      (
        SELECT jsonb_build_object(
          'bank_detail_id', hbd.bank_detail_id,
          'account_number', hbd.account_number,
          'routing_number', hbd.routing_number,
          'bank_name', hbd.bank_name,
          'account_holder_name', hbd.account_holder_name,
          'account_type',hbd.account_type
        )
        FROM handyman_bank_details hbd
        WHERE hbd.handyman_id = hi.handyman_id
        LIMIT 1
      ) AS bank_details,
      
        -- ReviewComment Details

     COALESCE((
      SELECT jsonb_agg(
        jsonb_build_object(
          'review_id', rc.review_id,
          'comment', rc.comment,
          'type', rc.type,
          'resubmitted_at', rc.resubmitted_at,
          'createdAt', rc."createdAt",
          'updatedAt', rc."updatedAt"
        )
      )
      FROM review_comments rc
      WHERE rc.handyman_id = hi.handyman_id
    ), '[]'::jsonb) AS review_comments

      FROM handyman_info hi
      WHERE hi.handyman_id = :handyman_id
        AND hi.is_verified = true
        AND hi.is_active = true;`,
      {
        'replacements':{handyman_id},
        'type':db.Sequelize.QueryTypes.SELECT
      }
    );

    const handymanInfo = handyman.formattedHandymanInfo(handymanDetails);

    return {'handyman_info':handymanInfo};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman details:', error);
    throw error;
  }
};

/**
 * Get specific handyman with pending status details including Handyman info, identity, licenses, service, area, work hours, pricing, languages.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const getHandymanDetails = async (handyman_id) => {
  try {  
    // Initialize db models.
    const db = await model.initializeModels();

    /**
     * Query to get the handyman details based on handyman_id, including various related entities such as address, identity, licenses, services, etc.
     * Uses multiple subqueries and JSON aggregations to return a fully structured and nested JSON response in a single DB call.
     * COALESCE ensures that if the aggregation result is NULL (i.e., no rows found), it defaults to an empty JSON array `[]`.
     * This prevents `null` in the final response.
     * jsonb_agg is used to aggregate multiple related rows (e.g., multiple licenses, services, or languages) into a JSON array.
     * Each element inside the array is built using jsonb_build_object to represent each item as a JSON object with named fields.
     */
    const handymanDetails = await db.sequelize.query(
      `SELECT 
        hi.first_name, 
        hi.last_name, 
        hi.email_id,
        hi.contact_number, 
        hi.about_me, 
        hi.alternate_contact_number, 
        hi.status,
        hi.rejection_comment, 
        hi.profile_picture_path, 
        hi.year_of_experience,
        hi.type, 
        hi.is_background_check, 
        hi.business_name, 
        hi.business_type, 
        hi.referral_code,

        -- Address as single object
        (
          SELECT jsonb_build_object(
            'address_id', ha.address_id,
            'address_line1', ha.address_line1,
            'address_line2', ha.address_line2,
            'state', ha.state,
            'city', ha.city,
            'postal_code', ha.postal_code,
            'country', ha.country,
            'land_mark', ha.land_mark
          )
          FROM handyman_address ha 
          WHERE ha.handyman_id = hi.handyman_id
          LIMIT 1
        ) AS address_details,

        -- Identity as single object
        (
          SELECT jsonb_build_object(
            'identity_id', hid.identity_id,
            'identity_number', hid.identity_number,
            'issued_date', hid.issued_date,
            'expiry_date', hid.expiry_date,
            'file_path', hid.file_path,
            'identity_type_id', itm.identity_type_id,
            'identity_type', itm.identity_type
          )
          FROM handyman_identity_details hid
          LEFT JOIN identity_type itm ON hid.identity_type_id = itm.identity_type_id
          WHERE hid.handyman_id = hi.handyman_id
          LIMIT 1
        ) AS identity_details,

      -- License details
      COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'license_id', hl.license_id,
            'license_number', hl.license_number,
            'license_issued_date', hl.license_issued_date,
            'license_expiry_date', hl.license_expiry_date,
            'license_file_path', hl.license_file_path,
            'reviewed_status', hl.reviewed_status,
            'rejection_comment', hl.rejection_comment,
            'license_type_id', ltm.license_type_id,
            'license_type', ltm.license_type
          )
        )
        FROM handyman_license hl
        LEFT JOIN license_type ltm ON hl.license_type_id = ltm.license_type_id
        WHERE hl.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS licenses,

       COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'service_id', hs.service_id,
            'is_active', hs.is_active,
            'category_id', sc.category_id,
            'category', sc.category,
            'file_path', sc.file_path,
            'price_id', hp.price_id,
            'base_charge', hp.base_charge,
            'base_charge_type', hp.base_charge_type
          )
        )
        FROM handyman_services hs 
        LEFT JOIN service_category sc ON sc.category_id = hs.category_id
        LEFT JOIN handyman_pricing hp ON hp.service_id = hs.service_id
        WHERE hs.handyman_id = hi.handyman_id AND hs.is_active = true
      ), '[]'::jsonb) AS services,

        -- Service area details
          COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'service_area_id', hsa.service_area_id,
              'state', hsa.state,
              'city', hsa.city
            )
          )
          FROM handyman_service_area hsa
          WHERE hsa.handyman_id = hi.handyman_id
        ), '[]'::jsonb) AS service_areas,

        -- Language proficiency details
        COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'handyman_language_id', hlp.handyman_language_id,
            'language', hlp.language
          )
        )
        FROM handyman_language_proficiency hlp 
        WHERE hlp.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS language_proficiencies,

         -- ReviewComment Details
       COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'review_id', rc.review_id,
            'comment', rc.comment,
            'type', rc.type,
            'resubmitted_at', rc.resubmitted_at,
            'createdAt', rc."createdAt",
            'updatedAt', rc."updatedAt"
          )
        )
        FROM review_comments rc
        WHERE rc.handyman_id = hi.handyman_id
      ), '[]'::jsonb) AS review_comments

      FROM handyman_info hi
      WHERE hi.handyman_id = :handyman_id
        AND hi.is_verified = true
        AND hi.is_active = true;`,
      {
        'replacements':{handyman_id},
        'type':db.Sequelize.QueryTypes.SELECT
      }
    );

    const handymanInfo = handyman.formattedHandymanInfo(handymanDetails);

    return {'handyman_info':handymanInfo};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman details:', error);
    throw error;
  }
};

module.exports = {getApprovedHandymanDetails, getHandymanDetails};