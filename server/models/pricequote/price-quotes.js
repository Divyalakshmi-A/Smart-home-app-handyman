/**
 * Defines the Price Quote model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for price quotes.
 */
const priceQuoteModel = (sequelize, DataTypes) => {
  const priceQuote = sequelize.define('priceQuote', {
    'quote_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'category_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_name':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'title':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'description':{
      'type':DataTypes.TEXT,
      'allowNull':false
    },
    'status':{
      'type':DataTypes.ENUM('Pending', 'Quoted', 'Accepted', 'Rejected', 'Cancelled'),
      'allowNull':false
    },
    'first_name':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'last_name':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'address_line1':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'address_line2':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'address_state':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'address_city':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'country':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'zip_code':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'land_mark':{
      'type':DataTypes.STRING,
      'allowNull':true,
      'validate':{
        'len':[0, 255]
      }
    },
    'contact_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'alternate_contact_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {
    'tableName':'price_quote', 'timestamps':true
  });

  return priceQuote;
};

module.exports = {priceQuoteModel};