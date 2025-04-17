const sinon = require('sinon');
const jwt = require('jsonwebtoken');

const decodeTokenService = require('../../services/common/decode-token-service');
const adminInfo = require('../../utils/admin/get-admin-info-by-id');

const sandbox = sinon.createSandbox();

const dummyDecodedDataWithRole = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'role':'Admin'
};
const dummyDecodedDataWithOutRole = {
  'handyman_id':1,
  'email_id':'bhoopeshkumar.t@kaaviansys.com'
};
const dummyAdminData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

describe('Decode token service', () => {
  beforeEach(() => {
    process.env.JWT_SECRET = 'Testing';
  });
  afterEach(() => {
    sandbox.restore();
  });
  
  it('should throw Authorization header missing error', async () => {

    const headerData = {'authorization':undefined};

    try {
      await decodeTokenService.decodeTokenService(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Authorization header missing');
      sinon.assert.match(error.status, 401);
    }
  });

  it('should throw token missing error', async () => {

    const headerData = {'authorization':'Bearer '};

    try {
      await decodeTokenService.decodeTokenService(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Token missing');
      sinon.assert.match(error.status, 401);
    }
  });

  it('should throw unauthorized access (token with no role) error', async () => {

    const tokenWithNoRole = jwt.sign(dummyDecodedDataWithOutRole, process.env.JWT_SECRET);

    const headerData = {'authorization':`Bearer ${tokenWithNoRole}`};

    try {
      await decodeTokenService.decodeTokenService(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Unauthorized access');
      sinon.assert.match(error.status, 403);
    }
  });

  it('should throw unauthorized access (token with role as Admin and dose not exist in database) error', async () => {

    const tokenWithAdminRole = jwt.sign(dummyDecodedDataWithRole, process.env.JWT_SECRET);
    sandbox.stub(adminInfo, 'getAdminInfoById').returns(null);

    const headerData = {'authorization':`Bearer ${tokenWithAdminRole}`};

    try {
      await decodeTokenService.decodeTokenService(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Unauthorized access');
      sinon.assert.match(error.status, 403);
    }
  });

  it('should return verification success message , valid status and role', async () => {

    const tokenWithAdminRole = jwt.sign(dummyDecodedDataWithRole, process.env.JWT_SECRET);
    sandbox.stub(adminInfo, 'getAdminInfoById').returns(dummyAdminData);

    const headerData = {'authorization':`Bearer ${tokenWithAdminRole}`};

    
    const value = await decodeTokenService.decodeTokenService(headerData);
    
    sinon.assert.match(value.message, 'Verification successful');
    sinon.assert.match(value.isValid, true);
    sinon.assert.match(value.role, 'Admin');
  });
});