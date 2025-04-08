/**
 * Defines the User FCM ID model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for User FCM ID.
 */
const userFcmIdModel = (sequelize, DataTypes) => {
  const UserFcmId = sequelize.define('UserFcmId', {
    'id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'fcm_id':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'unique':true
    }
  }, {
    'tableName':'user_fcm_ids',
    'timestamps':true
  });

  return UserFcmId;
};

module.exports = {userFcmIdModel};