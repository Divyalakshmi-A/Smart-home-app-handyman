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
      'allowNull':false,
      'validate':{
        'len':[3, 255]
      }
    },
    'last_name':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'len':[1, 255]
      }
    },
    'email_id':{
      'type':DataTypes.STRING,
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
    'is_approved':{
      'type':DataTypes.BOOLEAN,
      'defaultValue':false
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
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'fcm_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_active':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'default':true
    }
  }, {'tableName':'handyman_info', 'timestamps':true});

  return HandymanInfo;
};

module.exports = {handymanInfoModel};