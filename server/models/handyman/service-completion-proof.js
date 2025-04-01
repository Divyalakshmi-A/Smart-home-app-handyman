/**
 * Defines the ServiceCompletionProof model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for service completion proof.
 */
const serviceCompletionProofModel = (sequelize, DataTypes) => {
  const ServiceCompletionProof = sequelize.define('ServiceCompletionProof', {
    'completed_service_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'proof_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'proof_file_path':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'service_completion_proof', 'timestamps':true
  });

  return ServiceCompletionProof;
};

module.exports = {serviceCompletionProofModel};