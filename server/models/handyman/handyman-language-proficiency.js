/**
 * Defines the handyman language proficiency model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman language proficiency details.
 */
const handymanLanguageModel = (sequelize, DataTypes) => {
  const HandymanLanguage = sequelize.define('HandymanLanguage', {
    'handyman_language_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'language_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    }
  }, {'tableName':'handyman_language_proficiency', 'timestamps':true});

  return HandymanLanguage;
};

module.exports = {handymanLanguageModel};