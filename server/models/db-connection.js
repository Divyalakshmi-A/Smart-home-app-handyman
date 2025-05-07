require('dotenv').config();
const {Sequelize} = require('sequelize');

const model = require('./db-model');

const sequelize = new Sequelize({
  'username':process.env.DB_USER,
  'password':process.env.DB_PASSWORD,
  'database':process.env.DB_NAME,
  'host':process.env.DB_HOST,
  'dialect':'postgres',
  'port':process.env.DB_PORT,
  // eslint-disable-next-line no-console
  'logging':process.env.DB_LOGGING === 'true' ? console.log : false,
  'pool':{
    'max':process.env.DB_MAX_POOL || 20,
    'min':process.env.DB_MIN_POOL || 1,
    'acquire':process.env.DB_ACQUIRE_TIMEOUT || 120000,
    'idle':process.env.DB_IDLE_TIMEOUT || 30000
  },
  'dialectOptions':{
    'ssl':{
      'require':true,
      'rejectUnauthorized':false
    },
    'connectTimeout':process.env.DB_CONN_TIMEOUT || 30000
  }
});

// Function for initialize models
const initializeModels = async () => {
  const db = await model.dbModel(sequelize);
  return db;
};

/**
 * Establishes a connection to the postgreSQL database using Sequelize.
 *
 * @async
 * @function dbConnection
 * @throws Will throw an error if the connection fails.
 * @returns {Promise<string>} - A promise that resolves to a success message when the connection is established.
 */
const dbConnection = () => {
  return new Promise((resolve, reject) => {
    sequelize.authenticate()
      .then(() => resolve('DB connected'))
      .catch((err) => reject(err));
  });
};

module.exports = {dbConnection, sequelize, initializeModels};