/**
 * Defines the Booking model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for booking.
 */
const bookingModel = (sequelize, DataTypes) => {
  const Booking = sequelize.define('Booking', {
    'booking_id':{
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
    'contact_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'alternate_contact_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'description':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'service_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'service_time':{
      'type':DataTypes.TIME,
      'allowNull':false
    },
    'booking_status':{
      'type':DataTypes.ENUM('Pending', 'Accepted', 'Rejected', 'Service Completed', 'Cancelled'),
      'allowNull':false,
      'default':'Pending'
    },
    'payment_status':{
      'type':DataTypes.ENUM('Payment Pending', 'Payment Completed', 'Payment Done'),
      'allowNull':true
    },
    'comment':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'booking', 'timestamps':true});

  return Booking;
};

module.exports = {bookingModel};