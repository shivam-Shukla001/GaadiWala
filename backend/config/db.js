const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error('MONGO_URI is missing in .env file');
    }

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);

    if (error.message.includes('querySrv')) {
      console.log('DNS SRV lookup failed.');
      console.log('This usually means one of these:');
      console.log('1. Internet/DNS issue');
      console.log('2. Firewall/antivirus/network blocking MongoDB');
      console.log('3. Atlas SRV URI not resolving on your network');
      console.log('4. Try non-SRV connection string from MongoDB Atlas');
    }

    throw error;
  }
};

module.exports = connectDB;