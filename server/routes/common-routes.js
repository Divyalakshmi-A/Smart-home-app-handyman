const commonRoutes = (app) => {
  app.get('/', (req, res) => res.json({'message':'Hello World !'}));
}

module.exports = {commonRoutes};