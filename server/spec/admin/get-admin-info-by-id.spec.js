const sinon = require('sinon');
const model = require('../../models/db-connection');
const adminInfo = require('../../utils/admin/get-admin-info-by-id');

const sandbox = sinon.createSandbox();

const dummyAdminData = {
  'admin_id':3,
  'email_id':'bhoopeshkumar.t@kaaviansys.com',
  'password':'$2b$10$lv1Y156IGL0..FLOJCXWFu/c8tf1dcnJ2n84UFHU0W3nhMxEhH.bm',
  'createdAt':'2025-04-01T04:17:12.017Z',
  'updatedAt':'2025-04-01T04:17:12.017Z'
};

let findOneStub;
let dbQueryStub;
describe('Get admin info by email Id and admin Id', () => {
  beforeEach(() => {
    findOneStub = {
      'findOne':sandbox.stub()
    };
    dbQueryStub = sandbox.stub(model, 'initializeModels').resolves({
      'adminLoginInfo':findOneStub
    });
  });
  afterEach(() => {
    sandbox.restore();
  });
  it('should throw unexpected error', async () => {

    dbQueryStub.throws(new Error('Unexpected error'));

    try {
      await adminInfo.getAdminInfoById(null, null);
    } catch (error) {
      sinon.assert.match(error.message, 'Unexpected error');
    }
  });

  it('should return admin info', async () => {

    findOneStub.findOne.resolves(dummyAdminData);

    const value = await adminInfo.getAdminInfoById(dummyAdminData.admin_id, dummyAdminData.email_id);

    sinon.assert.match(value, dummyAdminData);
  });
});