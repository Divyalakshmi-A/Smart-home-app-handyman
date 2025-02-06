/**
 * Defines the CertificationType model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for certification type.
 */
const certificationTypeModel = (sequelize, DataTypes) => {
  const CertificationType = sequelize.define('CertificationType', {
    'certification_type_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'certification_type':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'certification_type', 'timestamps':true});

  return CertificationType;
};

module.exports = {certificationTypeModel};