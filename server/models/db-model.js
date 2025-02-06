const {Sequelize} = require('sequelize');

const {handymanInfoModel} = require('./handyman/handyman-info');
const {handymanIdentityModel} = require('./handyman/handman-identity-details');
const {identityTypeModel} =require('./handyman/identity-type');

/**
 * Initializes and syncs all database models with Sequelize.
 * This function defines associations between the models and creates a database object
 * that holds references to the models, Sequelize, and the sequelize instance.
 * @param {object} sequelize -  The Sequelize instance used for database operations.
 * @returns {Promise<void>} Returns a promise that resolves when the models have been synced with the database.
 */
const dbModel = async (sequelize) => {
  // Initialize all models
  const handymanInfo = handymanInfoModel(sequelize, Sequelize.DataTypes);
  const handymanIdentity = handymanIdentityModel(sequelize, Sequelize.DataTypes);
  const identityType = identityTypeModel(sequelize, Sequelize.DataTypes);
  const db = {
    Sequelize, sequelize, handymanInfo, handymanIdentity, identityType
  };

  // Sync all models with the database
  // db.sequelize.sync({'force':false})
  //   .then(() => {
  //     process.stdout.write('Tables are synced!');
  //   })
  //   .catch((error) => {
  //     process.stdout.write('Error syncing models:', error);
  //   });
  return db;
};

module.exports = {dbModel};