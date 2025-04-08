/**
 * Defines the Handyman FCM ID model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for Handyman FCM ID.
 */
const handymanFcmIdModel = (sequelize, DataTypes) => {
  const HandymanFcmId = sequelize.define('HandymanFcmId', {
    'id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'fcm_id':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'unique':true
    }
  }, {
    'tableName':'handyman_fcm_ids',
    'timestamps':true
  });

  return HandymanFcmId;
};

module.exports = {handymanFcmIdModel};