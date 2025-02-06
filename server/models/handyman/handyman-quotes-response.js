/**
 * Defines the HandymanQuotesResponse model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman quotes response.
 */
const handymanQuotesResponseModel = (sequelize, DataTypes) => {
  const HandymanQuotesResponse = sequelize.define('HandymanQuotesResponse', {
    'handyman_quote_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_quote_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'estimated_cost':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'estimated_duration':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'valid_until':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'status':{
      'type':DataTypes.ENUM('Pending', 'Sent', 'Accepted', 'Rejected', 'Expired'),
      'allowNull':false
    },    
    'price_details':{
      'type':DataTypes.JSON,
      'allowNull':true
    }
  }, {
    'tableName':'handyman_quotes_response', 'timestamps':true});

  return HandymanQuotesResponse;
};

module.exports = {handymanQuotesResponseModel};