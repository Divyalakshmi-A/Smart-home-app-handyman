const {HandymanPortfolioProps} = require('./handyman-portfolio');

const HandymanPortfolioMediaProps = {
  'portfolio_media_id':{
    'type':'string', 
    'required':true,
    'description':'Unique identifier for the portfolio media'
  },
  'portfolio_id':HandymanPortfolioProps['portfolio_id'],
  'file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/portfolio/img.jpg'
  }
};

const HandymanPortfolioMediaSchema = {
  'type':'object',
  'properties':HandymanPortfolioMediaProps,
  'required':['portfolio_media_id', 'portfolio_id', 'file_path']
};

module.exports = {HandymanPortfolioMediaProps, HandymanPortfolioMediaSchema};