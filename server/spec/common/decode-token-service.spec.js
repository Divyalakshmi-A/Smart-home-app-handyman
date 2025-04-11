const sinon = require('sinon');
const decodeTokenService = require('../../services/common/decode-token-service');
const adminInfo = require('../../utils/admin/get-admin-info-by-id');

const sandbox = sinon.createSandbox();

const tokenWithAdminRole = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6MywiZW1haWxfaWQiOiJiaG9vcGVzaGt1bWFyLnRAa2FhdmlhbnN5cy5jb20iLCJyb2xlIjoiQWRtaW4iLCJpYXQiOjE3NDQzNDc0NTJ9.UL8W0zzXUfBCeqgK0bdqXSPr-bfrmo2LlkagFeuCXm0';
const tokenWithNoRole = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJoYW5keW1hbl9pZCI6MTIxLCJlbWFpbF9pZCI6InRiaG9vcGVzaGt1bWFyQGdtYWlsLmNvbSIsImlzX3ZlcmlmaWVkIjp0cnVlLCJpYXQiOjE3NDQzNDkzNTZ9.P7E5QW-JNA6FbG2KPf_4hC4WNt7QmjKW7eF9lOa9bow';
const dummyAdminData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

describe('Decode token service', () => {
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

    const headerData = {'authorization':`Bearer ${tokenWithNoRole}`};

    try {
      await decodeTokenService.decodeTokenService(headerData);
    } catch (error) {
      sinon.assert.match(error.message, 'Unauthorized access');
      sinon.assert.match(error.status, 403);
    }
  });

  it('should throw unauthorized access (token with role as Admin and dose not exist in database) error', async () => {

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

    sandbox.stub(adminInfo, 'getAdminInfoById').returns(dummyAdminData);

    const headerData = {'authorization':`Bearer ${tokenWithAdminRole}`};

    
    const value = await decodeTokenService.decodeTokenService(headerData);
    
    sinon.assert.match(value.message, 'Verification successful');
    sinon.assert.match(value.isValid, true);
    sinon.assert.match(value.role, 'Admin');
  });
});