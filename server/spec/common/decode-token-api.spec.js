const sinon = require('sinon');
const jwt = require('jsonwebtoken');

const decodeTokenAPI = require('../../controller/common/decode-token-api');
const decodeTokenService = require('../../services/common/decode-token-service');
const decodeTokenUtils = require('../../utils/common/decode-token');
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
    process.env.JWT_SECRET = 'Testing';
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

    const tokenWithNoRole = jwt.sign(dummyDecodedDataWithOutRole, process.env.JWT_SECRET);
    const requestData = {'headers':{'authorization':`Bearer ${tokenWithNoRole}`}};

    await decodeTokenAPI.decodeTokenAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 403);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Unauthorized access'});
  });

  it('should send unauthorized access (token with role but user not available in database) as 403 error response', async () => {

    const tokenWithAdminRole = jwt.sign(dummyDecodedDataWithRole, process.env.JWT_SECRET);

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

    const tokenWithAdminRole = jwt.sign(dummyDecodedDataWithRole, process.env.JWT_SECRET);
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

    const tokenWithAdminRole = jwt.sign(dummyDecodedDataWithRole, process.env.JWT_SECRET);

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