/**
 * Defines the ServiceProof model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for service proof.
 */
const serviceProofModel = (sequelize, DataTypes) => {
  const ServiceProof = sequelize.define('ServiceProof', {
    'proof_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'Title':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'Description':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'proof_file_path':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'service_proof', 'timestamps':true});

  return ServiceProof;
};

module.exports = {serviceProofModel};