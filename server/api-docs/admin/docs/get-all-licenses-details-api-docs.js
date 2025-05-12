const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const getAllLicensesDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman license details from the database.',
    'description':'Fetches handyman license details with various query options like filter, select, sort, top, limit, and status.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'name':'handyman_id',
        'in':'query',
        'description':'Filter by handyman ID',
        'schema':{
          'type':'string',
          'example':'15'
        }
      },
      {
        'name':'filterquery',
        'in':'query',
        'description':'Filter by handyman fields (email_id, first_name, last_name, business_name)',
        'schema':{
          'type':'string',
          'example':'divya'
        }
      },
      {
        'name':'selectquery',
        'in':'query',
        'description':'Select specific handyman fields',
        'schema':{
          'type':'string',
          'example':'["email_id","first_name","last_name","business_name"]'
        }
      },
      {
        'name':'limit',
        'in':'query',
        'description':'Pagination limit and offset in array format',
        'schema':{
          'type':'string',
          'example':'["0","20"]'
        }
      },
      {
        'name':'top',
        'in':'query',
        'description':'Maximum number of records to return',
        'schema':{
          'type':'string',
          'example':'50'
        }
      },
      {
        'name':'sort',
        'in':'query',
        'description':'Sort the results by field and direction',
        'schema':{
          'type':'string',
          'example':'[["handyman_id","ASC"]]'
        }
      },
      {
        'name':'status',
        'in':'query',
        'description':'Filter licenses by reviewed status (Pending, Approved, Rejected)',
        'schema':{
          'type':'string',
          'enum':['Pending', 'Approved', 'Rejected'],
          'example':'Approved'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successfully fetched handyman license details',
        'schema':{
          'type':'object',
          'properties':{
            'License details':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'handyman_id':{'type':'number', 'example':12},
                  'first_name':{'type':'string', 'example':'John'},
                  'last_name':{'type':'string', 'example':'Doe'},
                  'email_id':{'type':'string', 'example':'john.doe@example.com'},
                  'business_name':{'type':'string', 'example':'Doe Handyman Services'},
                  'licenses':{
                    'type':'array',
                    'items':{
                      'type':'object',
                      'properties':{
                        'license_number':{'type':'string', 'example':'LIC123456'},
                        'reviewed_status':{
                          'type':'string',
                          'enum':['Pending', 'Approved', 'Rejected']
                        },
                        'issued_date':{'type':'string', 'example':'2024-10-01'}
                      }
                    }
                  },
                  'reviewComments':{
                    'type':'array',
                    'items':{
                      'type':'object',
                      'properties':{
                        'comment':{'type':'string', 'example':'Well-reviewed handyman.'},
                        'createdAt':{'type':'string', 'example':'2025-01-15T12:34:56Z'}
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '400':{
        'description':'Bad request due to invalid query',
        'content':{
          'application/json':{
            'schema':{
              'type':'object',
              'properties':{
                'error':{
                  'type':'string',
                  'example':'This filtering is not supported. || Invalid status. || Invalid element (search). || limit[0] || limit[1] must be number. || Top values must be in number. || Invalid element (sort).'
                }
              }
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getAllLicensesDetailsAPIDocs};
