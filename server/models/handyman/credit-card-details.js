/**
 * Defines the CreditCardDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for credit card details.
 */
const creditCardDetailsModel = (sequelize, DataTypes) => {
  const CreditCardDetails = sequelize.define('CreditCardDetails', {
    'credit_card_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'customer_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_available':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'defaultValue':false
    },
    'stripe_account_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'stripe_onboarding_status':{
      'type':DataTypes.ENUM('not_started', 'in_progress', 'completed', 'requires_more_info', 'errored', 'restricted'),
      'allowNull':false,
      'defaultValue':'not_started'
    }
  }, {
    'tableName':'credit_card_details',
    'timestamps':true,
    'validate':{
      eitherCustomerIdOrAccountIdRequired() {
        if (!this.customer_id && !this.stripe_account_id) {
          throw new Error('Either customer_id or stripe_account_id must be provided.');
        }
      }
    }
  });

  return CreditCardDetails;
};

module.exports = {creditCardDetailsModel};
