/**
 * Defines the handyman quote item model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman quote items item details.
 */
const handymanQuoteItemModel = (sequelize, DataTypes) => {
  const handymanQuoteItem = sequelize.define( 'handymanQuoteItem',
    {
      'item_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true
      },
      'quote_response_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'item_name':{
        'type':DataTypes.STRING,
        'allowNull':false
      },
      'unit_cost':{
        'type':DataTypes.DECIMAL(10, 2),
        'allowNull':false,
        'validate':{
          'min':0
        }
      },
      'quantity':{
        'type':DataTypes.INTEGER,
        'allowNull':false,
        'validate':{
          'min':1
        }
      },
      'total_cost':{
        'type':DataTypes.DECIMAL(10, 2),
        'allowNull':false,
        'validate':{
          /**
           * The validation works as follows:
           * - It ensures that unit_cost and quantity are defined.
           * - Computes the expected total cost (unit_cost * quantity).
           * - Compares the expected value with the provided total_cost.
           * - Throws an error if there is a mismatch 
           */
          isValidTotalCost(value) {
            if (this.unit_cost && this.quantity) {
              const expectedTotal = this.unit_cost * this.quantity;
              if (parseFloat(value) !== parseFloat(expectedTotal)) {
                throw new Error('total_cost must be equal to unit_cost * quantity');
              }
            }
          }
        }
      }
    },
    {'tableName':'handyman_quote_item', 'timestamps':true}
  );

  return handymanQuoteItem;
};

module.exports = {handymanQuoteItemModel};