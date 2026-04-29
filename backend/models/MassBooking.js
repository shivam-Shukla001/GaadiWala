const mongoose = require('mongoose');

const massBookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  pickup: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  passengersCount: {
    type: Number,
    required: true,
    min: 1
  },
  vehicleType: {
    type: String,
    enum: ['traveller', 'mini_bus', 'bus', 'van', 'fleet_suv'],
    required: true
  },
  contactDetails: {
    name: { type: String, required: true },
    phone: { type: String, required: true }
  },
  distance: {
    type: Number,
  },
  estimatedFare: {
    type: Number,
  },
  paymentMethod: {
    type: String,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'ongoing', 'completed', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('MassBooking', massBookingSchema);
