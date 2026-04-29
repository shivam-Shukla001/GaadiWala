const mongoose = require('mongoose');

const ambulanceRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  currentLocation: {
    type: String,
    required: true
  },
  hospitalDestination: {
    type: String,
    required: false
  },
  emergencyType: {
    type: String,
    required: true
  },
  patientDetails: {
    name: { type: String, required: true },
    age: { type: Number },
    contactPhone: { type: String, required: true }
  },
  priorityLevel: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    required: true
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

module.exports = mongoose.model('AmbulanceRequest', ambulanceRequestSchema);
