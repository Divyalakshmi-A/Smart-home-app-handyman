// Require Libraries
const express = require('express');
const SwaggerUI = require('swagger-ui-express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const http = require('http');
const {Server} = require('socket.io');  

// import required objects and functions
const {routes} = require('./routes/app-routes');
const {apiDocs} = require('./api-docs/api-docs');
const {dbConnection} = require('./models/db-connection');
const {fileValidation} =require('./controller/common/file-validation');
const {chatWithUser} = require('./utils/socket/chat-with-user');
const cronJob = require('./utils/cron/job-scheduler');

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

// Create an HTTP server using the Express app
const server = http.createServer(app);

// Initialize Socket.io on the created HTTP server with CORS enabled 
const io = new Server(server, {
  'cors':{
    'origin':'*', 
    'methods':['GET', 'POST'],
    'credentials':true
  }
});


// Initialize WebSocket event for chat
chatWithUser(io);

// Establish a database connection and start the server
dbConnection().then((message) => {
  // Start the job scheduler
  cronJob.jobScheduler();

  server.listen(PORT, () => {
    process.stdout.write(`${message} \nServer Listening on port ${PORT} \n`);
  });
});