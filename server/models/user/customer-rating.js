/**
 * Defines the CustomerRating model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for customer ratings.
 */
const customerRatingModel = (sequelize, DataTypes) => {
  const CustomerRating = sequelize.define('CustomerRating', {
    'rating_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'rating':{
      'type':DataTypes.DECIMAL(3, 2),
      'allowNull':true,
      'validate':{
        'min':0.0,
        'max':5.0
      }
    },
    'review':{
      'type':DataTypes.TEXT,
      'allowNull':true
    }
  }, {
    'tableName':'customer_rating',
    'timestamps':true
  });

  return CustomerRating;
};

module.exports = {customerRatingModel};