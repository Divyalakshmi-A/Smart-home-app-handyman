const messageModel = (sequelize, DataTypes) => {
  const Message = sequelize.define('Message', {
    'message_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'sender_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'sender_type':{
      'type':DataTypes.ENUM('user', 'handyman'),
      'allowNull':false
    },
    'receiver_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'receiver_type':{
      'type':DataTypes.ENUM('user', 'handyman'),
      'allowNull':false
    },
    'message':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'read_status':{
      'type':DataTypes.ENUM('Read', 'Unread'),
      'allowNull':true
    }
  }, {
    'tableName':'message',
    'timestamps':false
  });

  return Message;
};

module.exports = {messageModel};