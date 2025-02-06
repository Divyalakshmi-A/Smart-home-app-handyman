/**
 * Defines the BookedServices model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for booked services.
 */
const bookedServicesModel = (sequelize, DataTypes) => {
  const BookedServices = sequelize.define('BookedServices', {
    'booked_service_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'booking_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    }
  }, {
    'tableName':'booked_services', 'timestamps':true});

  return BookedServices;
};

module.exports = {bookedServicesModel};