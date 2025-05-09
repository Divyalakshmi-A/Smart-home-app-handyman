const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for Get All Certificate Details API 
 */
const getAllCertificateDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman info with certificates and reviews.',
    'description':'Get handyman info with associated certificates and review comments using filter, sort, limit, select, status, and search query options.',
    'produces':['application/json'],
    'consumes':['application/json'],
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
        'in':'query',
        'name':'search',
        'description':'Search handyman by handyman_id, first_name, last_name, or email_id',
        'schema':{
          'type':'string',
          'example':'joe'
        }
      },
      {
        'in':'query',
        'name':'sort',
        'description':'Sort handyman by fields like handyman_id, createdAt, updatedAt',
        'style':'deepObject',
        'explode':true,
        'schema':{
          'type':'array',
          'items':{
            'type':'array',
            'items':{'type':'string'},
            'minItems':2,
            'maxItems':2
          }
        },
        'example':[['handyman_id', 'ASC']]
      },
      {
        'in':'query',
        'name':'top',
        'description':'Limits the number of returned results',
        'schema':{
          'type':'number',
          'example':100
        }
      },
      {
        'in':'query',
        'name':'limit',
        'description':'Pagination offset and limit values',
        'schema':{
          'type':'array',
          'items':{
            'type':'number'
          }
        },
        'example':['0', '20']
      },
      {
        'in':'query',
        'name':'select',
        'description':'Fields to include in response. Excludes password and profile_picture_path.',
        'schema':{
          'type':'array',
          'items':{
            'type':'string'
          }
        },
        'example':['email_id', 'first_name', 'last_name']
      },
      {
        'in':'query',
        'name':'status',
        'description':'Filter by certificate reviewed_status (e.g., Pending, Approved, Rejected, Reviewed)',
        'schema':{
          'type':'array',
          'items':{
            'type':'string',
            'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']
          }
        },
        'example':['Pending']
      }
    ],
    'responses':{
      '200':{
        'description':'Returns handyman data with certificate and review details.',
        'schema':{
          'type':'object',
          'properties':{
            'handyman_id':{'type':'number', 'example':37},
            'first_name':{'type':'string', 'example':'divya'},
            'last_name':{'type':'string', 'example':'a'},
            'email_id':{'type':'string', 'example':'divyalakshmi10901@gmail.com'},
            'contact_number':{'type':'string', 'example':'(123) 456-7899'},
            'status':{'type':'string', 'example':'Approved'},
            'profile_picture_path':{
              'type':'string',
              'example':'smart-home-app/handyman/profile-pictures/35-Untitled design (6).png'
            },
            'type':{'type':'string', 'example':'Individual'},
            'createdAt':{'type':'string', 'example':'2025-02-06T12:21:57.404Z'},
            'updatedAt':{'type':'string', 'example':'2025-05-08T11:06:49.536Z'},
            'certificates':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'certificate_id':{'type':'number', 'example':52},
                  'certification_type_id':{'type':'number', 'example':2},
                  'certification_number':{'type':'string', 'example':'CERT67823'},
                  'certificate_issued_date':{'type':'string', 'example':'2024-09-27'},
                  'certificate_expiry_date':{'type':'string', 'example':'2025-04-21'},
                  'certificate_file_path':{
                    'type':'string',
                    'example':'smart-home-app/handyman/documents/certificates/24-handyman1-24.jpeg'
                  },
                  'reviewed_status':{
                    'type':'string',
                    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed'],
                    'example':'Pending'
                  },
                  'rejection_comment':{'type':['string', 'null'], 'example':null},
                  'createdAt':{'type':'string', 'example':'2025-03-17T11:55:02.075Z'},
                  'updatedAt':{'type':'string', 'example':'2025-05-08T07:29:57.663Z'}
                }
              }
            },
            'reviewComments':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'review_id':{'type':'number', 'example':8},
                  'comment':{'type':'string', 'example':'Mismatch'},
                  'type':{'type':'string', 'example':'Certificate'},
                  'resubmitted_at':{'type':'string', 'example':'2025-05-08T07:29:58.273Z'}
                }
              }
            }
          }
        }
      }
    },
    '400':{
      'description':'Invalid query parameters',
      'schema':{
        'type':'object',
        'properties':{
          'error':{
            'type':'string',
            'example':'Top value must be a number.|| No handyman found with the given filters. || Limit values must be numbers.|| Invalid element (search).|| Invalid sort element. || top and limit cannot be used at the same time || Only valid status like Pending, Approved, Rejected, and Reviewed are allowed. '
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {getAllCertificateDetailsAPIDocs};
