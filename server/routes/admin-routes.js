const adminRoutes = (app) => {
  app.get('/admin', (req, res) => res.json({'message':'Hello admin !'}));
};

module.exports = {adminRoutes};