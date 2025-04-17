const sinon = require('sinon');
const jwt = require('jsonwebtoken');

const handymanInfoAPI = require('../../controller/admin/get-handyman-info-api');
const handymanInfoService = require('../../services/admin/get-handyman-info-service');
const ajvValidation = require('../../services/common/ajv-validation');

const sandbox = sinon.createSandbox();

let responseDataStub;
describe('Get handyman info Admin API', () => {
  beforeEach(() => {
    responseDataStub = {
      'status':sandbox.stub().returnsThis(),
      'json':sandbox.stub()
    };
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('Should send Only handymanInfo elements are allowed as 400 error response', async () => {

    const invalidValueError = new Error('Only handymanInfo elements are allowed.');
    invalidValueError.status = 400;
    invalidValueError.name = 'GetHandymanInfoServiceError';
    
    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    sandbox.stub(handymanInfoService, 'getHandymanInfoService').throws(invalidValueError);

    const requestData = {'query':{'select':JSON.stringify(['user_id'])}};

    await handymanInfoAPI.getHandymanInfoAPI(requestData, responseDataStub);

    sinon.assert.calledOnce(responseDataStub.status);
    sinon.assert.calledWith(responseDataStub.status, 400);
    sinon.assert.calledOnce(responseDataStub.json);
    sinon.assert.calledWith(responseDataStub.json, {'error':'Only handymanInfo elements are allowed.'});
  });

  it('Should send unexpected error as 500 error response', async () => {

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    sandbox.stub(handymanInfoService, 'getHandymanInfoService').throws(new Error('Unexpected error'));

    const requestData = {'query':{'select':JSON.stringify(['email_id'])}};

    await handymanInfoAPI.getHandymanInfoAPI(requestData, responseDataStub);

    sinon.assert.calledOnce(responseDataStub.status);
    sinon.assert.calledWith(responseDataStub.status, 500);
    sinon.assert.calledOnce(responseDataStub.json);
    sinon.assert.calledWith(responseDataStub.json, {'error':'Unexpected error'});
  });

  it('Should send ajv validation error as 422 error response', async () => {

    const ajvError = [{
      'instancePath':'/select',
      'schemaPath':'#/properties/select/pattern',
      'keyword':'pattern',
      'params':{
        'pattern':'^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$'
      },
      'message':'must match pattern "^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$"'
    }];

    sandbox.stub(ajvValidation, 'ajvValidation').throws(ajvError);

    const requestData = {'query':{'select':JSON.stringify('email_id')}};

    await handymanInfoAPI.getHandymanInfoAPI(requestData, responseDataStub);

    sinon.assert.calledOnce(responseDataStub.status);
    sinon.assert.calledWith(responseDataStub.status, 422);
    sinon.assert.calledOnce(responseDataStub.json);
    sinon.assert.calledWith(responseDataStub.json, {'error':ajvError});
  });

  it('Should send handyman data and token as 200 success message', async () => {

    const token = sandbox.stub(jwt, 'sign').returns('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');

    sandbox.stub(ajvValidation, 'ajvValidation').returns({'status':200, 'error':null});
    sandbox.stub(handymanInfoService, 'getHandymanInfoService').returns({
      'Handyman_Info':[
        {'email_id':'sample@gmail.com'},
        {'email_id':'sample2@gmail.com'}
      ],
      'token':token
    });

    const requestData = {'query':{'select':JSON.stringify(['email_id'])}};

    await handymanInfoAPI.getHandymanInfoAPI(requestData, responseDataStub);

    sinon.assert.calledOnce(responseDataStub.status);
    sinon.assert.calledWith(responseDataStub.status, 200);
    sinon.assert.calledOnce(responseDataStub.json);
    sinon.assert.calledWith(responseDataStub.json, {
      'Handyman_Info':[
        {'email_id':'sample@gmail.com'},
        {'email_id':'sample2@gmail.com'}
      ],
      'token':token
    });
  });
});