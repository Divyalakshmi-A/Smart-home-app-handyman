const sinon = require('sinon');
const adminLoginUtils = require('../../utils/admin/get-admin-info');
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
describe('Utils to get Admin info based in email Id', () => {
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

  it('Should throw admin not fount error', async () => {

    findOneMethodStub.findOne.resolves(null);

    try {
      await adminLoginUtils.getAdminInfo('test@example.com');
    } catch (error) {
      sinon.assert.match(error.message, 'Admin not found, please enter valid email and password');
      sinon.assert.match(error.status, 404);
    }
  });

  it('should catch and throw unexpected error', async () => {

    sandbox.stub(adminLoginUtils, 'getAdminInfo').throws(new Error('error'));
    
    try {
      await adminLoginUtils.getAdminInfo(null);
    } catch (error) {
      sinon.assert.match(error.message, 'error');
    }
  });

  it('Should return admin info', async () => {

    findOneMethodStub.findOne.resolves(dummyReturnData);

    const value = await adminLoginUtils.getAdminInfo('bhoopeshkumar.t@kaaviansys.com');
    
    sinon.assert.match(value, dummyReturnData);
  });

});