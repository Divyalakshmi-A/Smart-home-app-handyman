// const model = require('../../models/db-connection');

// /**
//  * Retrieves detailed information for a specific handyman by their ID.
//  * Optimized to avoid timeout by limiting nested associations and enabling modular loading.
//  *
//  * @async
//  * @function getSpecificHandymanDetailsQuery
//  * @param {number|string} handyman_id - Handyman ID to fetch.
//  * @param {object} options - Optional config (e.g., { includeReviews: true, reviewLimit: 10 }).
//  * @returns {Promise<object>} - The handyman's details.
//  */
// const getSpecificHandymanDetailsQuery = async (handyman_id) => {
//   try {
//     // Initialize database model
//     const db = await model.initializeModels();
    
//     /**
//      * Fetches specific handyman details from the database based on the provided handyman_id.
//      * Includes basic information such as name, contact, status, profile, etc.
//      * Also includes associated data such as addresses, language proficiency, identity details, active services, 
//      * service areas, review comments, work hours, certificates, portfolio, insurance details, work preferences, and licenses.
//      * The query performs multiple joins with the relevant models (e.g., handymanAddress, handymanLanguage, handymanIdentity, etc.
//      * selects specific attributes from each related table to ensure only necessary data is retrieved.
//      * If any error occurs during the query execution, the error is caught and thrown for handling at a higher level.
//      */
//     const handymanInfo = await db.handymanInfo.findOne({
//       'where':{handyman_id},
//       'attributes':[
//         'handyman_id', 'first_name', 'last_name', 'email_id', 'contact_number',
//         'alternate_contact_number', 'status', 'profile_picture_path', 'year_of_experience',
//         'type', 'business_name', 'business_type', 'createdAt', 'updatedAt'
//       ],
//       'include':[
//         {
//           'model':db.handymanAddress,
//           'as':'addresses',
//           'attributes':['address_id', 'address_line1', 'address_line2', 'state', 'city', 'postal_code', 'country', 'land_mark'],
//           'required':false
//         },
//         {
//           'model':db.handymanLanguage,
//           'as':'languageProficiencies',
//           'attributes':['handyman_language_id', 'language'],
//           'required':false
//         },
//         {
//           'model':db.handymanIdentity,
//           'as':'identityDetails',
//           'required':false,
//           'attributes':['identity_id', 'identity_number', 'identity_type_id', 'issued_date', 'expiry_date', 'file_path'],
//           'include':[
//             {
//               'model':db.identityType,
//               'as':'identityType',
//               'attributes':['identity_type'],
//               'required':false
//             }
//           ]
//         },
//         {
//           'model':db.handymanServices,
//           'as':'services',
//           'where':{'is_active':true},
//           'required':false,
//           'attributes':['service_id', 'category_id', 'is_active'],
//           'include':[
//             {
//               'model':db.handymanPricing,
//               'as':'handymanPricing',
//               'required':false,
//               'attributes':['price_id', 'service_id', 'base_charge', 'base_charge_type']
//             }
//           ]
//         },
//         {
//           'model':db.handymanServiceArea,
//           'as':'serviceAreas',
//           'required':false,
//           'attributes':['service_area_id', 'state', 'city']
//         },
//         {
//           'model':db.reviewComments,
//           'as':'reviewComments',
//           'required':false,
//           'attributes':['review_id', 'comment', 'type'],
//           'order':[['createdAt', 'DESC']]
//         },
//         {
//           'model':db.handymanWorkHours,
//           'as':'workHours',
//           'required':false,
//           'attributes':['work_id', 'day_of_week', 'start_time', 'end_time', 'is_available']
//         },
//         {
//           'model':db.handymanCertificate,
//           'as':'certificates',
//           'required':false,
//           'attributes':['certificate_id', 'certification_type_id', 'certification_number', 'certificate_issued_date', 'certificate_expiry_date', 'certificate_file_path', 'reviewed_status']
//         },
//         {
//           'model':db.handymanPortfolio,
//           'as':'portfolio',
//           'required':false,
//           'attributes':['portfolio_id', 'title', 'description'],
//           'include':[
//             {
//               'model':db.portfolioMedia,
//               'as':'portfolioMedia',
//               'required':false,
//               'attributes':['portfolio_media_id', 'portfolio_id', 'file_path']
//             }
//           ]
//         },
//         {
//           'model':db.handymanInsurance,
//           'as':'insurances',
//           'required':false,
//           'attributes':['insurance_id', 'policy_number', 'insurance_type_id', 'liability_proof_path', 'issued_date', 'expiry_date', 'is_verified', 'comment']
//         },
//         {
//           'model':db.handymanWorkPreference,
//           'as':'workPreference',
//           'required':false,
//           'attributes':['work_preference_id', 'same_hours_every_day', 'same_hours_week_days', 'emergency_availability']
//         },
//         {
//           'model':db.handymanLicense,
//           'as':'licenses',
//           'required':false,
//           'attributes':['license_id', 'license_number', 'license_type_id', 'license_issued_date', 'license_expiry_date', 'license_file_path', 'reviewed_status']
//         }
//       ]
//     });

//     return handymanInfo;
//   } catch (error) {
//     throw error;
//   }
// };

// module.exports = {getSpecificHandymanDetailsQuery};

const {sequelize} = require('../../models/db-connection');

const getSpecificHandymanDetailsQuery = async (handyman_id) => {
  try {

    const query = `
SELECT 
  hi.handyman_id,
  hi.first_name,
  hi.last_name,
  hi.email_id,
  hi.contact_number,
  hi.alternate_contact_number,
  hi.status,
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

  -- Services with Pricing
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'service_id', hs.service_id,
      'category_id', hs.category_id,
      'is_active', hs.is_active,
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
      'type', rc.type
    ))
    FROM review_comments rc
    WHERE rc.handyman_id = hi.handyman_id
  ), '[]'::json) AS reviewComments,

  -- Work Hours
  COALESCE((
    SELECT json_agg(jsonb_build_object(
      'work_id', wh.work_id,
      'day_of_week', wh.day_of_week,
      'start_time', wh.start_time,
      'end_time', wh.end_time,
      'is_available', wh.is_available
    ))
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
      'media', (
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

    const result = await sequelize.query(query, {
      'replacements':{handyman_id},
      'type':sequelize.QueryTypes.SELECT
    });   

    console.log(result[0]);
    
    
    return result[0];
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificHandymanDetailsQuery};
