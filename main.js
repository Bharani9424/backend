require('dotenv').config();

const express = require('express');
const { PORT } = require('./config/server.config');
const dbConnection = require('./config/dbConnection.config');
const noteRoutes = require('./routes/note.route');
const errorHandler = require('./utils/errorHandler');

const app = express();

app.use(express.json());
app.use('/notes', noteRoutes);
app.use('/api/notes', noteRoutes);
app.use(errorHandler);

async function startServer() {
  await dbConnection();

  app.listen(PORT, () => {
    console.log(`Notes API listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start Notes API:', error);
  process.exitCode = 1;
});
