const {HandymanInfoProps} = require('./handyman-info');

const HandymanPortfolioProps = {
  'portfolio_id':{
    'type':'string',
    'required':true,
    'description':'Unique identifier for the portfolio'
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'title':{
    'type':'string',
    'required':true,
    'description':'Title of the portfolio'
  },
  'description':{
    'type':'string',
    'required':false,
    'description':'Detailed description of the portfolio'
  }
};
const HandymanPortfolioSchema = {
  'type':'object',
  'properties':HandymanPortfolioProps,
  'required':['portfolio_id', 'handyman_id', 'title']
};

module.exports = {HandymanPortfolioProps, HandymanPortfolioSchema};