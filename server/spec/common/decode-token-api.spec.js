const sinon = require('sinon');
// const decodeTokenAPI = require('../../controller/common/decode-token-api');
// const decodeTokenService = require('../../services/common/decode-token-service');

const sandbox = sinon.createSandbox();

describe('Decode Token API', () => {
  afterEach(() => {
    sandbox.restore();
  });

  it('Should send token decoding failed as 401 error response', async () => {

  });
});