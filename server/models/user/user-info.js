/**
 * Defines the UserInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for user details.
 */
const userModel = (sequelize, DataTypes) => {
  const UserInfo = sequelize.define('UserInfo', {
    'user_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'saleor_user_id':{
      'type':DataTypes.STRING,
      'allowNull':false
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
      'allowNull':true
    },
    'alternate_contact_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_verified':{
      'type':DataTypes.BOOLEAN,
      'defaultValue':false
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
  }, {'tableName':'user_info', 'timestamps':true});

  return UserInfo;
};

module.exports = {userModel};