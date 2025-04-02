const {HandymanInfoProps} = require('./handyman-info');

const HandymanPortfolioProps = {
  'portfolio_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'title':{
    'type':'string',
    'required':true,
    'example':'Modern Kitchen Renovation'
  },
  'description':{
    'type':'string',
    'example':'A full kitchen remodel including cabinets, countertops, and lighting.'
  }
};

const HandymanPortfolioSchema = {
  'HandymanPortfolio':{
    'type':'object',
    'properties':{
      ...HandymanPortfolioProps
    },
    'required':['portfolio_id', 'handyman_id', 'title']
  }
};

module.exports = {HandymanPortfolioSchema, HandymanPortfolioProps};
