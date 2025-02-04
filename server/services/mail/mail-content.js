const Sib = require('sib-api-v3-sdk');
require('dotenv').config();

/**
 * create a mail content for sending otp
 * @param {String} otp
 * @param {String} email_id
 * @param {String} templateId
 * @returns {Object} response
 */

const createOTPMailContent = async(otp, email_id, templateId) => {
  try {

    // sendSmtpEmail used to set up the details of the mail
    const mailContent = new Sib.SendSmtpEmail();

    mailContent.sender = {'email':process.env.SENDER_EMAILID};
    mailContent.templateId = +templateId;
    mailContent.to = [{'email':email_id}];
    mailContent.params = {'otp':otp};
    return (mailContent);
  } catch (err) {
    throw err;
  }
};

module.exports = {
  createOTPMailContent
};
