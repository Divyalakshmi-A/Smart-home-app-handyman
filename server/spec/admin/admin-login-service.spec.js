const sinon = require('sinon');
const jwt = require('jsonwebtoken');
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

describe('Admin Login Service', () => {
  afterEach(() => {
    sandbox.restore();
  });

  it('Should throw Admin not found. Please provide valid email and password.', async () => {

    sandbox.stub(adminLoginUtils, 'getAdminInfo').throws({'message':'Admin not found, please enter valid email and password', 'status':404});
    
    try {
      await adminLoginService.adminLogin('testing@example.com', '12345678');
    } catch (error) {
      sinon.assert.match(error.message, 'Admin not found, please enter valid email and password');
      sinon.assert.match(error.status, 404);
    }
  });

  it('Should throw invalid password error', async () => {

    sandbox.stub(adminLoginUtils, 'getAdminInfo').returns(dummyReturnData);

    try {
      await adminLoginService.adminLogin('bhoopeshkumar.t@kaaviansys.com', '12345678');
    } catch (error) {
      sinon.assert.match(error.message, 'Invalid password');
      sinon.assert.match(error.status, 401);
    }
  });

  it('Should pass the condition and return success message and token', async () => {

    sandbox.stub(adminLoginUtils, 'getAdminInfo').returns(dummyReturnData);

    const tokenData = {
      'admin_id':3,
      'email_id':'bhoopeshkumar.t@Kaaviansys.com'
    };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET);

    const value = await adminLoginService.adminLogin('bhoopeshkumar.t@Kaaviansys.com', 'Password123');
    
    sinon.assert.match(value.message, 'Successfully logged In.');
    sinon.assert.match(value.token, token);
  });

});