const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
/**
 * Delete portfolio from DB Swagger Documentation
 */

const deletePortfolioAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete an handyman portfolio entry',
    'description':'Deletes a specific portfolio entry if it belongs to the given handyman.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'portfolio_id',
        'in':'path',
        'description':'ID of the portfolio to be deleted',
        'required':true,
        'type':'integer'
      },
      {
        'name':'handyman_id',
        'in':'query',
        'description':'ID of the handyman who owns the portfolio',
        'required':true,
        'type':'integer'
      },
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Portfolio Deleted Successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Portfolio deleted successfully.'
            }
          }
        }
      },
      '400':{
        'description':'400 Error response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Portfolio not found or does not belong to the specified handyman.'
            }
          }
        }
      },
      '404':{
        'description':'404 Portfolio Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Portfolio not found'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {deletePortfolioAPIDocs};
