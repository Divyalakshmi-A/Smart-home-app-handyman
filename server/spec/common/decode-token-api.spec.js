const sinon = require('sinon');
const decodeTokenAPI = require('../../controller/common/decode-token-api');
const decodeTokenService = require('../../services/common/decode-token-service');
const decodeTokenUtils = require('../../utils/common/decode-token');
const adminInfo = require('../../utils/admin/get-admin-info-by-id');

const sandbox = sinon.createSandbox();

const tokenWithAdminRole = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6MywiZW1haWxfaWQiOiJiaG9vcGVzaGt1bWFyLnRAa2FhdmlhbnN5cy5jb20iLCJyb2xlIjoiQWRtaW4iLCJpYXQiOjE3NDQzNDc0NTJ9.UL8W0zzXUfBCeqgK0bdqXSPr-bfrmo2LlkagFeuCXm0';
const tokenWithNoRole = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJoYW5keW1hbl9pZCI6MTIxLCJlbWFpbF9pZCI6InRiaG9vcGVzaGt1bWFyQGdtYWlsLmNvbSIsImlzX3ZlcmlmaWVkIjp0cnVlLCJpYXQiOjE3NDQzNDkzNTZ9.P7E5QW-JNA6FbG2KPf_4hC4WNt7QmjKW7eF9lOa9bow';
const dummyDecodedData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'role':'Admin',
  'iat':1744347452
};
const dummyAdminData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

let responseData;
describe('Decode Token API', () => {
  beforeEach(() => {
    responseData = {'json':sandbox.stub(), 'status':sandbox.stub().returnsThis()};
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('Should send Authorization header missing as 401 error response', async () => {

    const requestData = {'headers':{'authorization':undefined}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 401);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Authorization header missing'});
  });

  it('should send token missing as 401 error response', async () => {
    
    const requestData = {'headers':{'authorization':'Bearer '}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 401);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Token missing'});
  });

  it('should send unauthorized access (token with no role) as 403 error response', async () => {

    const requestData = {'headers':{'authorization':`Bearer ${tokenWithNoRole}`}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 403);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Unauthorized access'});
  });

  it('should send unauthorized access (token with role but data not available in database) as 403 error response', async () => {

    sandbox.stub(decodeTokenUtils, 'decodeToken').returns(dummyDecodedData);
    sandbox.stub(adminInfo, 'getAdminInfoById').returns(null);

    const requestData = {'header':{'authorization':`Bearer ${tokenWithAdminRole}`}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 403);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Unauthorized access'});
  });

  it('should send internal server error as 500 error response', async () => {

    const internalServerError = new Error('Internal server error');

    sandbox.stub(decodeTokenService, 'decodeTokenService').throws(internalServerError);

    const requestData = {'header':{'authorization':`Bearer ${tokenWithAdminRole}`}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 500);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':internalServerError});
  });

  it('should send verification successful as 200 success response', async () => {
    
    sandbox.stub(decodeTokenUtils, 'decodeToken').returns(dummyDecodedData);
    sandbox.stub(adminInfo, 'getAdminInfoById').returns(dummyAdminData);

    const requestData = {'header':{'authorization':`Bearer ${tokenWithAdminRole}`}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 200);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {
      'message':'Verification successful',
      'isValid':true,
      'role':'Admin'
    });
  });
});