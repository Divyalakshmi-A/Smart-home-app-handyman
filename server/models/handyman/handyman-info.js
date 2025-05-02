const ROOT = process.env.NODE_ENV === 'DEV' ? `${process.env.SPACE_ROOT_FOLDER}-dev` : process.env.SPACE_ROOT_FOLDER;

/**
 * Defines the HandymanInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman details.
 */
const handymanInfoModel = (sequelize, DataTypes) => {
  const HandymanInfo = sequelize.define('HandymanInfo', {
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'first_name':{
      'type':DataTypes.STRING,
      'allowNull':true,
      'validate':{
        'len':[3, 255]
      }
    },
    'last_name':{
      'type':DataTypes.STRING,
      'allowNull':true,
      'validate':{
        'len':[1, 255]
      }
    },
    'email_id':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'isEmail':true
      },
      'unique':true
    },
    'password':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'len':[8, 255]
      }
    },
    'contact_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'alternate_contact_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_verified':{
      'type':DataTypes.BOOLEAN,
      'defaultValue':false
    },
    'status':{
      'type':DataTypes.ENUM('Pending', 'Approved', 'Rejected', 'Reviewed'),
      'allowNull':false,
      'defaultValue':'Pending'
    },
    'rejection_comment':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'profile_picture_path':{
      'type':DataTypes.STRING,
      'allowNull':true,
      'default':`${ROOT}/handyman/profile_pictures/default_pfp.jpg`
    },
    'year_of_experience':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'about_me':{
      'type':DataTypes.TEXT,
      'allowNull':false
    },
    'type':{
      'type':DataTypes.ENUM('Individual', 'Business'),
      'allowNull':false
    },
    'is_background_check':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'defaultValue':false
    },
    'business_name':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'business_type':{
      'type':DataTypes.ENUM('LLC', 'Sole proprietorship', 'S-CORP', 'C-CORP'),
      'allowNull':true
    },
    'referral_code':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_active':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'default':true
    },
    'stripe_customer_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {'tableName':'handyman_info', 'timestamps':true});

  /**
   *  Add a Sequelize hook that runs before the validation process begins.
   *  This ensures that certain fields are required only under certain conditions.
   */
  HandymanInfo.addHook('beforeValidate', (handyman) => {
    if (handyman.type === 'Individual') {
      const requiredFields = ['first_name', 'last_name'];

      requiredFields.forEach((field) => {
        if (!handyman[field]) {
          throw new Error(`${field} is required for an individual handyman.`);
        }
      });
    } else if (handyman.type === 'Business') {
      const requiredFields = ['business_name', 'business_type'];

      requiredFields.forEach((field) => {
        if (!handyman[field]) {
          throw new Error(`${field} is required for a business handyman.`);
        }
      });
    }
  });

  return HandymanInfo;
};

module.exports = {handymanInfoModel};