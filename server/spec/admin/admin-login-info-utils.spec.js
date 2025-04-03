const sinon = require('sinon');
const adminLoginUtils = require('../../utils/admin/get-admin-login-info');
const model = require('../../models/db-connection');

const sandbox = sinon.createSandbox();

const dummyReturnData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

let findOneMethodStub;
let dbQueryStub;
describe('Utils to get Admin info based on email Id', () => {
  beforeEach(() => {
    findOneMethodStub = {
      'findOne':sandbox.stub()
    };
    dbQueryStub = sandbox.stub(model, 'initializeModels').resolves({
      'adminLoginInfo':findOneMethodStub
    });
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('Should throw unexpected error', async () => {

    dbQueryStub.throws(new Error('Unexpected error'));
    
    try {
      await adminLoginUtils.findOneAdminInfo(null);
    } catch (error) {
      sinon.assert.match(error.message, 'Unexpected error');
    }
  });

  it('Should return admin info', async () => {

    findOneMethodStub.findOne.resolves(dummyReturnData);

    const value = await adminLoginUtils.findOneAdminInfo('bhoopeshkumar.t@kaaviansys.com');
    
    sinon.assert.match(value, dummyReturnData);
  });

});