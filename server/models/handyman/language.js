/**
 * Defines the language model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for language details.
 */
const languageModel = (sequelize, DataTypes) => {
  const Language = sequelize.define('Language', {
    'language_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'language':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'len':[3, 255]
      }
    }
  }, {'tableName':'language', 'timestamps':true});

  return Language;
};

module.exports = {languageModel};