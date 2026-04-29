require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gaadiwala';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    const adminEmail = 'admin@gaadiwala.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin user already exists! Ensuring role is set to admin.');
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Role updated to admin successfully!');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@123', salt);

    const newAdmin = new User({
      name: 'System Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin'
    });

    await newAdmin.save();
    console.log('Admin user created successfully!');
    console.log('Email: admin@gaadiwala.com');
    console.log('Password: Admin@123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
