require('dotenv').config();
const mongoose = require('mongoose');
const Vehicle = require('./models/Vehicle');
const User = require('./models/User'); // Need a user for the owner

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Find any user to act as owner
    const user = await User.findOne();
    if (!user) {
      console.log('No user found to set as owner. Please create a user first.');
      process.exit(1);
    }

    const testVehicle = {
      brand: 'Mercedes-Benz',
      model: 'S-Class S500',
      year: 2024,
      price: 120000,
      mileage: 5000,
      condition: 'Certified Pre-Owned',
      description: 'The pinnacle of automotive luxury. Features advanced driver assistance, massaging seats, and burmester 4D audio.',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2000&auto=format&fit=crop',
      category: 'ride',
      seating_capacity: 4,
      fuel_type: 'Hybrid',
      transmission: 'Automatic',
      base_fare: 100,
      per_km_rate: 25,
      is_available: true,
      features: ['Sunroof', 'Massage Seats', 'Ambient Lighting', 'Air Suspension'],
      owner: user._id
    };

    const created = await Vehicle.create(testVehicle);
    console.log('Successfully created vehicle:');
    console.log(JSON.stringify(created.toJSON(), null, 2));

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

run();
