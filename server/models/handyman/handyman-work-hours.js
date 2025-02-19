/**
 * Defines the HandymanWorkHours model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman work hours.
 */
const handymanWorkHoursModel = (sequelize, DataTypes) => {
  const HandymanWorkHours = sequelize.define('HandymanWorkHours', {
    'work_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'day_of_week':{
      'type':DataTypes.ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'),
      'allowNull':false
    },
    'start_time':{
      'type':DataTypes.TIME,
      'allowNull':false
    },
    'end_time':{
      'type':DataTypes.TIME,
      'allowNull':false
    },
    'is_available':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'defaultValue':true
    }
  }, {
    'tableName':'handyman_work_hours', 'timestamps':true});

  return HandymanWorkHours;
};

module.exports = {handymanWorkHoursModel};