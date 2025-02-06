/**
 * Defines the HandymanWorkPreference model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman work preference.
 */
const handymanWorkPreferenceModel = (sequelize, DataTypes) => {
  const HandymanWorkPreference = sequelize.define('HandymanWorkPreference', {
    'work_preference_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'same_hours_every_day':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    },
    'same_hours_week_days':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    },
    'emergency_availability':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    }
  }, {
    'tableName':'handyman_work_preference', 'timestamps':true});

  return HandymanWorkPreference;
};

module.exports = {handymanWorkPreferenceModel};