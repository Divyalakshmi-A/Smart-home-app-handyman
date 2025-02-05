/**
 * Defines the Address model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman profile details.
 */
const handymanProfileModel = (sequelize, DataTypes) => {
  const HandymanProfile = sequelize.define('HandymanProfile',
    {
      'handyman_profile_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true
      },
      'handyman_id':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'profile_picture_path':{
        'type':DataTypes.STRING,
        'allowNull':true
      },
      'year_of_experience':{
        'type':DataTypes.INTEGER,
        'allowNull':false
      },
      'rating_average':{
        'type':DataTypes.DECIMAL,
        'allowNull':true
      },
      'review_count':{
        'type':DataTypes.INTEGER,
        'allowNull':true
      }
    }, {'tableName':'handyman_profile', 'timestamps':true});
  return HandymanProfile;
};

module.exports = {handymanProfileModel};