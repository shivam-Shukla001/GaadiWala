const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  mileage: {
    type: Number,
    required: true,
  },
  condition: {
    type: String,
    enum: ['New', 'Used', 'Certified Pre-Owned'],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1936&auto=format&fit=crop', // Default premium car image
  },
  category: {
    type: String,
    enum: ['ride', 'rental', 'goods', 'ambulance', 'mass'],
    default: 'ride',
  },
  seating_capacity: {
    type: Number,
    default: 4,
  },
  fuel_type: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
    default: 'Petrol',
  },
  transmission: {
    type: String,
    enum: ['Manual', 'Automatic'],
    default: 'Automatic',
  },
  base_fare: {
    type: Number,
    default: 50,
  },
  per_km_rate: {
    type: Number,
    default: 10,
  },
  is_available: {
    type: Boolean,
    default: true,
  },
  features: [{
    type: String,
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true });

// Virtual for 'name' to keep backward compatibility with components that might use vehicle.name
vehicleSchema.virtual('name').get(function() {
  return `${this.brand} ${this.model}`;
});

// Ensure virtuals are included in JSON
vehicleSchema.set('toJSON', { virtuals: true });
vehicleSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
