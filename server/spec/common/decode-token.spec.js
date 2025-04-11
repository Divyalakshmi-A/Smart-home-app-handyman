const sinon = require('sinon');
const decodeTokenUtils = require('../../utils/common/decode-token');

const sandbox = sinon.createSandbox();

const tokenWithAdminRole = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6MywiZW1haWxfaWQiOiJiaG9vcGVzaGt1bWFyLnRAa2FhdmlhbnN5cy5jb20iLCJyb2xlIjoiQWRtaW4iLCJpYXQiOjE3NDQzNDc0NTJ9.UL8W0zzXUfBCeqgK0bdqXSPr-bfrmo2LlkagFeuCXm0';

describe('Decode token', () => {
  afterEach(() => {
    sandbox.restore();
  });
  it('should throw authorization header missing error', async () => {

    const headerData = {'authorization':undefined};

    try {
      await decodeTokenUtils.decodeToken(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Authorization header missing');
      sinon.assert.match(error.status, 401);
    }
  });

  it('should throw token missing error', async () => {

    const headerData = {'authorization':'Bearer '};

    try {
      await decodeTokenUtils.decodeToken(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Token missing');
      sinon.assert.match(error.status, 401);
    }
  });

  it('should return decoded data', async () => {

    const headerData = {'authorization':`Bearer ${tokenWithAdminRole}`};

    const value = await decodeTokenUtils.decodeToken(headerData);

    sinon.assert.match(value.admin_id, 3);
    sinon.assert.match(value.email_id, 'bhoopeshkumar.t@kaaviansys.com');
    sinon.assert.match(value.role, 'Admin');
  });
});