
// Require Libraries
const express = require('express');
const SwaggerUI = require('swagger-ui-express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

// import required objects and functions
const {routes} = require('./routes/app-routes');
const {apiDocs} = require('./api-docs/api-docs');
const {dbConnection} = require('./models/db-connection');
const {fileValidation} =require('./controller/common/file-validation');
const cronJob = require('./utils/cron/update-bookings-status-to-expired');

// Create an instance of Express.js
const app = express();
const upload = multer();

const PORT = process.env.PORT || 3002;

// Serve Swagger API documentation at the /api-docs endpoint
app.use('/api-docs', SwaggerUI.serve, SwaggerUI.setup(apiDocs, {'explorer':true}));

// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors({}));

// Multer middleware for converting formData to array of object.
app.use(upload.any());

// File validation middleware
app.use(fileValidation);

// Parse incoming JSON requests
app.use(bodyParser.json());

// Register application routes
routes(app);

// Establish a database connection and start the server
dbConnection().then((message) => {
  // Schedule the job to run every day at 12:00AM
  cronJob.jobScheduler();

  app.listen(PORT, () => {
    process.stdout.write(`${message} \nServer Listening on port ${PORT} \n`);
  });
});