const model = require('../../models/db-connection');

/**
 * Retrieves detailed information for a specific handyman by their ID.
 * Optimized to avoid timeout by limiting nested associations and enabling modular loading.
 *
 * @async
 * @function getSpecificHandymanDetailsQuery
 * @param {number|string} handyman_id - Handyman ID to fetch.
 * @param {object} options - Optional config (e.g., { includeReviews: true, reviewLimit: 10 }).
 * @returns {Promise<object>} - The handyman's details.
 */
const getSpecificHandymanDetailsQuery = async (handyman_id, options = {}) => {
  try {
    // Initialize database model
    const db = await model.initializeModels();
    
    /**
     * Fetches specific handyman details from the database based on the provided handyman_id.
     * Includes basic information such as name, contact, status, profile, etc.
     * Also includes associated data such as addresses, language proficiency, identity details, active services, 
     * service areas, review comments, work hours, certificates, portfolio, insurance details, work preferences, and licenses.
     * The query performs multiple joins with the relevant models (e.g., handymanAddress, handymanLanguage, handymanIdentity, etc.
     * selects specific attributes from each related table to ensure only necessary data is retrieved.
     * If any error occurs during the query execution, the error is caught and thrown for handling at a higher level.
     */
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{handyman_id},
      'attributes':[
        'handyman_id', 'first_name', 'last_name', 'email_id', 'contact_number',
        'alternate_contact_number', 'status', 'profile_picture_path', 'year_of_experience',
        'type', 'business_name', 'business_type', 'createdAt', 'updatedAt'
      ],
      'include':[
        {
          'model':db.handymanAddress,
          'as':'addresses',
          'attributes':['address_id', 'address_line1', 'address_line2', 'state', 'city', 'postal_code', 'country', 'land_mark'],
          'required':false
        },
        {
          'model':db.handymanLanguage,
          'as':'languageProficiencies',
          'attributes':['handyman_language_id', 'language'],
          'required':false
        },
        {
          'model':db.handymanIdentity,
          'as':'identityDetails',
          'required':false,
          'attributes':['identity_id', 'identity_number', 'identity_type_id', 'issued_date', 'expiry_date', 'file_path'],
          'include':[
            {
              'model':db.identityType,
              'as':'identityType',
              'attributes':['identity_type'],
              'required':false
            }
          ]
        },
        {
          'model':db.handymanServices,
          'as':'services',
          'where':{'is_active':true},
          'required':false,
          'attributes':['service_id', 'category_id', 'is_active'],
          'include':[
            {
              'model':db.handymanPricing,
              'as':'handymanPricing',
              'required':false,
              'attributes':['price_id', 'service_id', 'base_charge', 'base_charge_type']
            }
          ]
        },
        {
          'model':db.handymanServiceArea,
          'as':'serviceAreas',
          'required':false,
          'attributes':['service_area_id', 'state', 'city']
        },
        ...(options.includeReviews ? [{
          'model':db.reviewComments,
          'as':'reviewComments',
          'required':false,
          'attributes':['review_id', 'comment', 'type'],
          'order':[['createdAt', 'DESC']]
        }] : []),
        {
          'model':db.handymanWorkHours,
          'as':'workHours',
          'required':false,
          'attributes':['work_id', 'day_of_week', 'start_time', 'end_time', 'is_available']
        },
        ...(options.includeCertificates ? [{
          'model':db.handymanCertificate,
          'as':'certificates',
          'required':false,
          'attributes':['certificate_id', 'certification_type_id', 'certification_number', 'certificate_issued_date', 'certificate_expiry_date', 'certificate_file_path', 'reviewed_status']
        }] : []),
        ...(options.includePortfolio ? [{
          'model':db.handymanPortfolio,
          'as':'portfolio',
          'required':false,
          'attributes':['portfolio_id', 'title', 'description'],
          'include':[
            {
              'model':db.portfolioMedia,
              'as':'portfolioMedia',
              'required':false,
              'attributes':['portfolio_media_id', 'portfolio_id', 'file_path']
            }
          ]
        }] : []),
        ...(options.includeInsurance ? [{
          'model':db.handymanInsurance,
          'as':'insurances',
          'required':false,
          'attributes':['insurance_id', 'policy_number', 'insurance_type_id', 'liability_proof_path', 'issued_date', 'expiry_date', 'is_verified', 'comment']
        }] : []),
        {
          'model':db.handymanWorkPreference,
          'as':'workPreference',
          'required':false,
          'attributes':['work_preference_id', 'same_hours_every_day', 'same_hours_week_days', 'emergency_availability']
        },
        {
          'model':db.handymanLicense,
          'as':'licenses',
          'required':false,
          'attributes':['license_id', 'license_number', 'license_type_id', 'license_issued_date', 'license_expiry_date', 'license_file_path', 'reviewed_status']
        }
      ]
    });

    return handymanInfo;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificHandymanDetailsQuery};

// const model = require('../../models/db-connection');

// /**
//  * Retrieves detailed information for a specific handyman by their ID using raw SQL.
//  * Supports conditional inclusion of nested data like reviews, certificates, etc.
//  *
//  * @param {number|string} handyman_id
//  * @param {object} options - e.g., { includeReviews: true, includeCertificates: true }
//  * @returns {Promise<object>}
//  */
// const getSpecificHandymanDetailsQuery = async (handyman_id, options = {}) => {
//   try {
//     const db = await model.initializeModels();

//     // Base SELECT with main handyman info
//     let sql = `
//       SELECT h.*, 
//         ha.address_id, ha.address_line1, ha.address_line2, ha.state AS address_state, ha.city AS address_city, ha.postal_code, ha.country, ha.land_mark,
//         hl.handyman_language_id, hl.language,
//         hi.identity_id, hi.identity_number, hi.identity_type_id, hi.issued_date, hi.expiry_date, hi.file_path,
//         it.identity_type,
//         hs.service_id, hs.category_id, hs.is_active,
//         hp.price_id, hp.base_charge, hp.base_charge_type,
//         hsa.service_area_id, hsa.state AS service_area_state, hsa.city AS service_area_city,
//         hw.work_id, hw.day_of_week, hw.start_time, hw.end_time, hw.is_available,
//         hwf.work_preference_id, hwf.same_hours_every_day, hwf.same_hours_week_days, hwf.emergency_availability,
//         hlc.license_id, hlc.license_number, hlc.license_type_id, hlc.license_issued_date, hlc.license_expiry_date, hlc.license_file_path, hlc.reviewed_status
//         ${options.includeReviews ? ', rc.review_id, rc.comment, rc.type' : ''}
//         ${options.includeCertificates ? ', hc.certificate_id, hc.certification_type_id, hc.certification_number, hc.certificate_issued_date, hc.certificate_expiry_date, hc.certificate_file_path, hc.reviewed_status' : ''}
//         ${options.includePortfolio ? ', hpft.portfolio_id, hpft.title, hpft.description, pm.portfolio_media_id, pm.file_path' : ''}
//         ${options.includeInsurance ? ', hiu.insurance_id, hiu.policy_number, hiu.insurance_type_id, hiu.liability_proof_path, hiu.issued_date AS insurance_issued_date, hiu.expiry_date AS insurance_expiry_date, hiu.is_verified, hiu.comment AS insurance_comment' : ''}
//       FROM handyman_info h
//         LEFT JOIN handyman_address ha ON h.handyman_id = ha.handyman_id
//         LEFT JOIN handyman_language_proficiency hl ON h.handyman_id = hl.handyman_id
//         LEFT JOIN handyman_identity_details hi ON h.handyman_id = hi.handyman_id
//         LEFT JOIN identity_type it ON hi.identity_type_id = it.identity_type_id
//         LEFT JOIN handyman_services hs ON h.handyman_id = hs.handyman_id AND hs.is_active = TRUE
//         LEFT JOIN handyman_pricing hp ON hs.service_id = hp.service_id
//         LEFT JOIN handyman_service_area hsa ON h.handyman_id = hsa.handyman_id
//         LEFT JOIN handyman_work_hours hw ON h.handyman_id = hw.handyman_id
//         LEFT JOIN handyman_work_preference hwf ON h.handyman_id = hwf.handyman_id
//         LEFT JOIN handyman_license hlc ON h.handyman_id = hlc.handyman_id
//         ${options.includeReviews ? 'LEFT JOIN review_comments rc ON h.handyman_id = rc.handyman_id' : ''}
//         ${options.includeCertificates ? 'LEFT JOIN handyman_certificate hc ON h.handyman_id = hc.handyman_id' : ''}
//         ${options.includePortfolio ? 'LEFT JOIN handyman_portfolio hpft ON h.handyman_id = hpft.handyman_id LEFT JOIN handyman_portfolio_media pm ON hpft.portfolio_id = pm.portfolio_id' : ''}
//         ${options.includeInsurance ? 'LEFT JOIN handyman_insurance hiu ON h.handyman_id = hiu.handyman_id' : ''}
//       WHERE h.handyman_id = :handyman_id
//     `;

//     // You can also add LIMIT/OFFSET or GROUP BY if needed
//     const [results] = await db.sequelize.query(sql, {
//       'replacements':{handyman_id},
//       'type':db.sequelize.QueryTypes.SELECT
//     });

//     return results;
//   } catch (error) {
//     throw error;
//   }
// };

// module.exports = {getSpecificHandymanDetailsQuery};