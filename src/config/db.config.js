const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/';
    const mongoDbName = process.env.MONGO_DB_NAME || 'fdfed';
    await mongoose.connect(mongoUri, { dbName: mongoDbName });
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('DB Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;