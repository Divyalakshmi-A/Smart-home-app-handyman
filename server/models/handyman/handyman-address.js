/**
 * Defines the Address model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman address details.
 */
const handymanAddressModel = (sequelize, DataTypes) => {
  const HandymanAddress = sequelize.define('HandymanAddress',
    {
      'address_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true
      },
      'handyman_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'address_line1':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[5, 255]
        }
      },
      'address_line2':{
        'type':DataTypes.STRING,
        'allowNull':true,
        'validate':{
          'len':[2, 100]
        }
      },
      'state':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[2, 100]
        }
      },
      'city':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[2, 100]
        }
      },
      'postal_code':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'is':/^[0-9]{5,6}$/
        }
      },
      'country':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[2, 100]
        }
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
        'allowNull':true
      },
      'alternate_contact_number':{
        'type':DataTypes.STRING,
        'allowNull':true
      }
    }, {'tableName':'handyman_address', 'timestamps':true});
  return HandymanAddress;
};

module.exports = {handymanAddressModel};