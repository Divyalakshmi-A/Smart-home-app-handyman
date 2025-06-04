/**
 * Defines the Checkout model (Local check) using Sequelize.
 * @param {object} sequelize - The Sequelize instance. 
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for cart details.
 */
const checkoutDetailsModel = (sequelize, DataTypes) => {
  const CheckoutDetails = sequelize.define('CheckoutDetails', {
    'checkout_id':{ 
      'type':DataTypes.INTEGER, 
      'primaryKey':true, 
      'autoIncrement':true 
    },
    'user_id':{ 
      'type':DataTypes.INTEGER, 
      'allowNull':false 
    },
    'saleor_checkout_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'stripe_payment_intent_id':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'saleor_variant_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'combo_id':{ 
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'type':{
      'type':DataTypes.ENUM('Product', 'Combo', 'Cart'),
      'allowNull':false
    },
    'saleor_order_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'payment_status':{
      'type':DataTypes.ENUM('Pending', 'Paid'),
      'allowNull':false,
      'default':'Pending'
    }
  }, {'tableName':'checkout_details', 'timestamps':true
  });
  return CheckoutDetails;
};

module.exports = {checkoutDetailsModel};