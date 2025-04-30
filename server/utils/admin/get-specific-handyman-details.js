const model = require('../../models/db-connection');

/**
 * Retrieves detailed information for a specific handyman by their ID.
 *
 * @async
 * @function getSpecificHandymanDetailsQuery
 * @param {number|string} handyman_id - The unique identifier of the handyman to fetch.
 * @returns {Promise<object>} - A Promise that resolves to an object containing the handyman's details including:
 *   - Basic information (name, contact, profile, status, etc.)
 *   - Addresses
 *   - Language proficiencies
 *   - Identity details
 *   - Active services and related pricing
 *   - Service areas
 *   - Review comments
 *   - Work hours
 *   - Certificates
 *   - Portfolio and media
 *   - Insurance details
 *   - Work preferences
 *   - Licenses
 * @throws {Error} - Throws an error if the database query fails.
 */
const getSpecificHandymanDetailsQuery = async (handyman_id) => {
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
          'attributes':[
            'identity_id',
            'identity_number',
            'identity_type_id',
            'issued_date',
            'expiry_date',
            'file_path'
          ]
        },
        {
          'model':db.handymanServices,
          'as':'services',
          'where':{'is_active':true},
          'required':false,
          'attributes':[
            'service_id',
            'category_id',
            'is_active'
          ],
          'include':[
            {
              'model':db.handymanPricing,
              'as':'handymanPricing',
              'required':false,
              'attributes':[
                'price_id',
                'service_id',
                'base_charge',
                'base_charge_type'
              ]
            }
          ]},
        {
          'model':db.handymanServiceArea,
          'as':'serviceAreas',
          'required':false,
          'attributes':[
            'service_area_id',
            'state',
            'city'
          ]
        },
        {
          'model':db.reviewComments,
          'as':'reviewComments',
          'required':false,
          'attributes':[
            'review_id',
            'comment',
            'type'
          ]
        },
        {
          'model':db.handymanWorkHours,
          'as':'workHours',
          'required':false,
          'attributes':[
            'work_id',
            'day_of_week',
            'start_time',
            'end_time',
            'is_available'
          ]
        },
        {
          'model':db.handymanCertificate,
          'as':'certificates',
          'required':false,
          'attributes':[
            'certificate_id',
            'certification_type_id',
            'certification_number',
            'certificate_issued_date',
            'certificate_expiry_date',
            'certificate_file_path',
            'reviewed_status'
          ]
        },
        {
          'model':db.handymanPortfolio,
          'as':'portfolio',
          'required':false,
          'attributes':[
            'portfolio_id',
            'title',
            'description'
          ],
          'include':[
            {
              'model':db.portfolioMedia,
              'as':'portfolioMedia',
              'required':false,
              'attributes':[
                'portfolio_media_id',
                'portfolio_id',
                'file_path'
              ]
            }
          ]
        },
        {
          'model':db.handymanInsurance,
          'as':'insurances',
          'required':false,
          'attributes':[
            'insurance_id',
            'policy_number',
            'insurance_type_id',
            'liability_proof_path',
            'issued_date',
            'expiry_date',
            'is_verified',
            'comment'
          ]
        },
        {
          'model':db.handymanWorkPreference,
          'as':'workPreference',
          'required':false,
          'attributes':[
            'work_preference_id',
            'same_hours_every_day',
            'same_hours_week_days',
            'emergency_availability'
          ]
        },
        {
          'model':db.handymanLicense,
          'as':'licenses',
          'required':false,
          'attributes':[
            'license_id',
            'handyman_id',
            'license_number',
            'license_type_id',
            'license_issued_date',
            'license_expiry_date',
            'license_file_path',
            'reviewed_status'
          ]
        }       
      ]
    });

    return handymanInfo;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificHandymanDetailsQuery};