const LanguageProps = {
  'language_id':{
    'type':'integer',
    'example':1
  },
  'language':{
    'type':'string',
    'required':true,
    'minLength':3,
    'maxLength':255,
    'example':'English'
  }
};

const LanguageSchema = {
  'Language':{
    'type':'object',
    'properties':{
      ...LanguageProps
    },
    'required':['language']
  }
};

module.exports = {LanguageProps, LanguageSchema};