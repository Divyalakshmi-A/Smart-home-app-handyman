const sinon = require('sinon');
const jwt = require('jsonwebtoken');
const ajvValidation = require('../../services/common/ajv-validation');
const adminLoginApi = require('../../controller/admin/admin-login-api');
const adminLoginService = require('../../services/admin/admin-login-service');
const adminLoginUtils = require('../../utils/admin/get-admin-info');

const sandbox = sinon.createSandbox();

const dummyReturnData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

let responseData;
let getAdminInfoUtilsStub;
describe('Admin Login method', () => {
  beforeEach(() => {
    getAdminInfoUtilsStub = sandbox.stub(adminLoginUtils, 'getAdminInfo');
    responseData = {'json':sandbox.stub(), 'status':sandbox.stub().returnsThis()};
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('Should return admin not found. Please enter valid email and password', async () => {

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    getAdminInfoUtilsStub.throws({'status':404, 'message':'Admin not found, please enter valid email and password'});

    const requestData = {'body':{'email_Id':'testing@example.com', 'password':'12345678'}};

    await adminLoginApi.adminLoginAPI(requestData, responseData);
    
    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 404);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Admin not found, please enter valid email and password'});
  });

  it('Should return ajv validation error message', async () => {
    
    const ajvError = [{
      'instancePath':'/email_Id',
      'schemaPath':'#/properties/email_Id/pattern',
      'keyword':'pattern',
      'params':{
        'pattern':'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$'
      },
      'message':'must match pattern "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$"'
    }];
    sandbox.stub(ajvValidation, 'ajvValidation').throws(ajvError);

    const requestData = {'body':{'email_Id':'testing@@example.com', 'password':'12345678'}};
    
    await adminLoginApi.adminLoginAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 422);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':ajvError});
  });

  it('Should return invalid password', async () => {

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    getAdminInfoUtilsStub.returns(dummyReturnData);

    const requestData = {'body':{'email_Id':'testing@example.com', 'password':'12345678'}};

    await adminLoginApi.adminLoginAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 401);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'Invalid password'});
  });

  it('Should return unexpected error', async () => {

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    getAdminInfoUtilsStub.returns(dummyReturnData);
    sandbox.stub(adminLoginService, 'adminLogin').throws(new Error('error'));

    const requestData = {'body':{'email_Id':'testing@example.com', 'password':'Password123'}};

    await adminLoginApi.adminLoginAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 500);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'error':'error'});
  });

  it('Should return Successfully logged In.', async () => {

    const tokenData = {
      'admin_id':3,
      'email_id':'bhoopeshkumar.t@kaaviansys.com'
    };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET);

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    getAdminInfoUtilsStub.returns(dummyReturnData);
    sandbox.stub(adminLoginService, 'adminLogin').returns({'message':'Successfully logged In.', 'token':token});

    const requestData = {'body':{'email_Id':'bhoopeshkumar.t@kaaviansys.com', 'password':'Password123'}};

    await adminLoginApi.adminLoginAPI(requestData, responseData);

    sinon.assert.calledOnce(responseData.status);
    sinon.assert.calledWith(responseData.status, 200);
    sinon.assert.calledOnce(responseData.json);
    sinon.assert.calledWith(responseData.json, {'message':'Successfully logged In.', 'token':token});
  });

});