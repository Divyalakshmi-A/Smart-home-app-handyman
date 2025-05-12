const Sib = require('sib-api-v3-sdk');
require('dotenv').config();

/**
 * function for send an email
 * @param {Object} mailContent
 * @returns {Object} response
 */
const sendMail = async (mailContent) => {
  try {
    // eslint-disable-next-line no-console
    console.log('API Key:', process.env.API_KEY_SENDINBLUE);

    // assign apikey and make a call with sendinblue
    Sib.ApiClient.instance.authentications['api-key'].apiKey = process.env.API_KEY_SENDINBLUE;

    // used to access the methods provided by the transactionalEmailApi
    const transactionalEmailApi = new Sib.TransactionalEmailsApi();

    // sendTransacEmail allows to send transactional emails
    const mailResponse = await transactionalEmailApi.sendTransacEmail(mailContent);
    // eslint-disable-next-line no-console
    console.log(mailResponse);
    
    return mailResponse;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.log('Error in sendMail:', err);
    throw err;
  }
};

module.exports = {sendMail};