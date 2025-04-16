const sinon = require('sinon');
const jwt = require('jsonwebtoken');

const decodeTokenUtils = require('../../utils/common/decode-token');

const sandbox = sinon.createSandbox();

const jwtSecretTest = 'Testing';
const dummyDecodedData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'role':'Admin'
};

let stubbedToken;
describe('Decode token', () => {
  beforeEach(() => {
    process.env.JWT_SECRET = 'Testing';
    stubbedToken = jwt.sign(dummyDecodedData, jwtSecretTest);
  });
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

    const headerData = {'authorization':`Bearer ${stubbedToken}`};

    const value = await decodeTokenUtils.decodeToken(headerData);

    sinon.assert.match(value.admin_id, 3);
    sinon.assert.match(value.email_id, 'bhoopeshkumar.t@kaaviansys.com');
    sinon.assert.match(value.role, 'Admin');
  });
});