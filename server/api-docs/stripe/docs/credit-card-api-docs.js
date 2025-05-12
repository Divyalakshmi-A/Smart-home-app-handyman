const {getCreditCardDetailsAPIDocs} = require('../../handyman/docs/get-credit-card-details-api-docs');
const {storeCreditCardAPIDocs} = require('./store-credit-card-details-api-docs');
const {deleteCreditCardDetailsAPIDocs} = require('./delete-credit-card-details-api-docs');

const creditCardAPIDocs = {
  'get':getCreditCardDetailsAPIDocs,
  'post':storeCreditCardAPIDocs,
  'delete':deleteCreditCardDetailsAPIDocs
};

module.exports = {creditCardAPIDocs};