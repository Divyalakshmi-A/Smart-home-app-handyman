/**
 * Defines the UserQuotesRequest model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for user quotes request.
 */
const userQuotesRequestModel = (sequelize, DataTypes) => {
  const UserQuotesRequest = sequelize.define('UserQuotesRequest', {
    'user_quote_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'description':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'request_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'status':{
      'type':DataTypes.ENUM('Requested', 'Pending', 'Quoted', 'Accepted', 'Rejected', 'Expired', 'Cancelled'),
      'allowNull':false
    },   
    'image_file_path':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {
    'tableName':'user_quotes_request', 'timestamps':true
  });

  return UserQuotesRequest;
};

module.exports = {userQuotesRequestModel};