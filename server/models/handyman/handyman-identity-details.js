/**
 * Defines the identity model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman identity details.
 */
const handymanIdentityModel = (sequelize, DataTypes) => {
  const HandymanIdentity = sequelize.define('HandymanIdentity',
    {
      'identity_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true,
        'allowNull':false
      },
      'handyman_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'identity_number':{
        'type':DataTypes.STRING,
        'allowNull':false
      },
      'identity_type_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'issued_date':{
        'type':DataTypes.DATE,
        'allowNull':true
      },
      'expiry_date':{
        'type':DataTypes.DATE,
        'allowNull':true
      },
      'file_path':{
        'type':DataTypes.STRING,
        'allowNull':true
      }
    }, {'tableName':'handyman_identity_details', 'timestamps':true});
  return HandymanIdentity;
};

module.exports = {handymanIdentityModel};