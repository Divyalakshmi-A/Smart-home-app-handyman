const sinon = require('sinon');

const model = require('../../models/db-connection');
const handymanInfoService = require('../../services/admin/get-handyman-info-service');

const sandbox = sinon.createSandbox();

let findAllMethodStub;
let dbQueryStub;
describe('Get handyman data service', () => {
  beforeEach(() => {
    findAllMethodStub = {
      'findAll':sandbox.stub()
    };
    dbQueryStub = sandbox.stub(model, 'initializeModels').resolves({
      'handymanInfo':findAllMethodStub
    });
  });
  afterEach(() => {
    sandbox.restore();
  });

  it('Should throw handyman not found as error', async () => {

    findAllMethodStub.findAll.resolves([]);

    const value = {'select':JSON.stringify(['email_id']), 'top':JSON.stringify(100)};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Handyman not found.');
    }
  });

  it('Should throw top values must be in number as error', async () => {

    const value = {'top':JSON.stringify(['hi'])};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Top values must be in number.');
    }
  });

  it('Should throw limit[0] cannot be higher than limit[1] as error', async () => {

    const value = {'limit':JSON.stringify([20, 1])};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'limit[0] cannot be higher than limit[1].');
    }
  });

  it('Should throw only true/false is allowed. as error', async () => {

    const value = {'isVerified':JSON.stringify('lol')};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Only true/false is allowed.');
    }
  });

  it('Should throw only valid status like Pending, Approved and Rejected are allowed as error', async () => {

    const value = {'status':JSON.stringify(['Deleted'])};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Only valid status like Pending, Approved and Rejected are allowed.');
    }
  });

  it('Should throw only handymanInfo elements are allowed as error', async () => {

    const value = {'select':JSON.stringify(['user_id'])};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Only handymanInfo elements are allowed.');
    }
  });

  it('Should throw invalid element has been given as error', async () => {

    const value = {'sort':JSON.stringify(['user_id'])};

    try {
      await handymanInfoService.getHandymanInfoService(value);
    } catch (error) {
      sinon.assert.match(error.message, 'Invalid element has been given.');
    }
  });

  it('Should return handyman data(Covered:search, select, sort, isVerified) as success', async () => {

    findAllMethodStub.findAll.resolves([
      {
        'email_id':'bhoopesh.t@kaaviansys.com',
        'first_name':'Bhoopesh',
        'last_name':'T'
      }
    ]);
    const value = {
      'search':JSON.stringify('bhoo'),
      'select':JSON.stringify(['email_id', 'first_name', 'last_name']),
      'sort':JSON.stringify(['handyman_id']),
      'isVerified':JSON.stringify(false)
    };

    const handymanData = await handymanInfoService.getHandymanInfoService(value);

    sinon.assert.match(handymanData.handyman_info, [
      {
        'email_id':'bhoopesh.t@kaaviansys.com',
        'first_name':'Bhoopesh',
        'last_name':'T'
      }
    ]);
  });

  it('Should return handyman data(Covered:status, limit and search) as success', async () => {

    findAllMethodStub.findAll.resolves([
      {
        'handyman_id':77,
        'first_name':'Bhoopesh',
        'last_name':'T',
        'email_id':'bhoopesh.t@kaaviansys.com'
      }
    ]);
    const value = {
      'status':JSON.stringify(['Pending', 'Approved']),
      'limit':JSON.stringify([70, 200]),
      'search':JSON.stringify(77)
    };

    const handymanData = await handymanInfoService.getHandymanInfoService(value);

    sinon.assert.match(handymanData.handyman_info, [
      {
        'handyman_id':77,
        'first_name':'Bhoopesh',
        'last_name':'T',
        'email_id':'bhoopesh.t@kaaviansys.com'
      }
    ]);
  });
});