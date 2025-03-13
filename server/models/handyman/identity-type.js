/**
 * Defines the UserInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for identity type details.
 */
const identityTypeModel = (sequelize, DataTypes) => {
  const IdentityType = sequelize.define('IdentityType', {
    'identity_type_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'identity_type':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'len':[3, 255]
      }
    },
    'type':{
      'type':DataTypes.ENUM('Individual', 'Business'),
      'allowNull':false
    }
  }, {'tableName':'identity_type', 'timestamps':true});

  return IdentityType;
};

module.exports = {identityTypeModel};