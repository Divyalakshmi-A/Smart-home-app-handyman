const {HandymanPortfolioProps} = require('./handyman-portfolio');

const HandymanPortfolioMediaProps = {
  'portfolio_media_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'portfolio_id':HandymanPortfolioProps['portfolio_id'],
  'file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/portfolio/image1.jpg'
  }
};

const HandymanPortfolioMediaSchema = {
  'HandymanPortfolioMedia':{
    'type':'object',
    'properties':{
      ...HandymanPortfolioMediaProps
    },
    'required':['portfolio_media_id', 'portfolio_id', 'file_path']
  }
};

module.exports = {HandymanPortfolioMediaSchema, HandymanPortfolioMediaProps};
