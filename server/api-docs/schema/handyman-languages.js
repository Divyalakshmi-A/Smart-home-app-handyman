const {HandymanInfoProps} = require('./handyman-info');

const HandymanLanguageProps = {
  'handyman_language_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':HandymanInfoProps['handyman_id'].required,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'language':{
    'type':'string',
    'required':true,
    'example':'en'
  }
};

const HandymanLanguageSchema = {
  'HandymanLanguage':{
    'type':'object',
    'properties':{
      ...HandymanLanguageProps
    },
    'required':['handyman_language_id', 'handyman_id', 'language']
  }
};

module.exports = {HandymanLanguageProps, HandymanLanguageSchema};