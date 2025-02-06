/**
 * Defines the MessageMedia model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for message media.
 */
const messageMediaModel = (sequelize, DataTypes) => {
  const MessageMedia = sequelize.define('MessageMedia', {
    'message_media_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'message_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'file_path':{
      'type':DataTypes.STRING, 
      'allowNull':true
    }
  }, {
    'tableName':'message_media',
    'timestamps':false
  });

  return MessageMedia;
};

module.exports = {messageMediaModel};