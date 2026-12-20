const mongoose = require('mongoose');

async function dbConnection() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI is not configured');
  }

  await mongoose.connect(mongoUri);
  console.log('Database Connected');
}

module.exports = dbConnection;
