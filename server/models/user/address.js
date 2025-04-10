/**
 * Defines the Address model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for address details.
 */
const addressModel = (sequelize, DataTypes) => {
  const Address = sequelize.define('Address',
    {
      'address_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true
      },
      'saleor_address_id':{
        'type':DataTypes.STRING,
        'allowNull':false
      },
      'user_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'first_name':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[3, 255]
        }
      },
      'last_name':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[1, 255]
        }
      },
      'building_address':{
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
          'len':[5, 255]
        }
      },
      'country':{
        'type':DataTypes.STRING,
        'allowNull':false,
        'validate':{
          'len':[2, 100]
        }
      },
      'country_area':{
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
      'land_mark':{
        'type':DataTypes.STRING,
        'allowNull':true,
        'validate':{
          'len':[0, 255]
        }
      },
      'primary_address':{
        'type':DataTypes.BOOLEAN,
        'defaultValue':false
      },
      'contact_number':{
        'type':DataTypes.STRING,
        'allowNull':true
      },
      'alternate_contact_number':{
        'type':DataTypes.STRING,
        'allowNull':true
      }
    }, {'tableName':'address', 'timestamps':true});
  return Address;
};

module.exports = {addressModel};