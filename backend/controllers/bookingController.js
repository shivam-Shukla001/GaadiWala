const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const mongoose = require('mongoose');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private (Customer)
exports.createBooking = async (req, res) => {
  try {
    const { vehicle_id, pickup_location, dropoff_location } = req.body;

    const vehicle = await Vehicle.findById(vehicle_id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    if (!vehicle.is_available) {
      return res.status(400).json({ success: false, message: 'Vehicle is currently not available' });
    }

    // Mock distance and fare calculation for MVP
    const distance = 10; // mock 10km
    const total_fare = vehicle.base_fare + (distance * vehicle.per_km_rate);

    const booking = await Booking.create({
      customer: req.user._id,
      provider: vehicle.owner,
      vehicle: vehicle._id,
      pickup_location,
      dropoff_location,
      distance,
      total_fare,
      status: 'pending'
    });

    res.status(201).json({ success: true, message: 'Booking created successfully', data: booking });
  } catch (error) {
    console.error("Create Booking Error:", error);
    res.status(500).json({ success: false, message: 'Server error creating booking' });
  }
};

// @desc    Get logged in customer's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private (Customer)
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('vehicle')
      .populate('provider', 'name email')
      .sort('-createdAt');

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error("Get My Bookings Error:", error);
    res.status(500).json({ success: false, message: 'Server error fetching bookings' });
  }
};

// @desc    Get provider's incoming requests
// @route   GET /api/bookings/provider-requests
// @access  Private (Provider)
exports.getProviderRequests = async (req, res) => {
  try {
    const bookings = await Booking.find({ provider: req.user._id })
      .populate('vehicle')
      .populate('customer', 'name email')
      .sort('-createdAt');

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error("Get Provider Requests Error:", error);
    res.status(500).json({ success: false, message: 'Server error fetching requests' });
  }
};

// @desc    Update booking status (by Provider)
// @route   PUT /api/bookings/:id/status
// @access  Private (Provider)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['confirmed', 'ongoing', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check if the user is the provider for this booking
    if (booking.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this booking' });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({ success: true, message: `Booking status updated to ${status}`, data: booking });
  } catch (error) {
    console.error("Update Booking Status Error:", error);
    res.status(500).json({ success: false, message: 'Server error updating booking status' });
  }
};

// @desc    Get mock estimate for fare
// @route   POST /api/bookings/estimate
// @access  Public
exports.getEstimate = async (req, res) => {
  try {
    const { vehicle_id, pickup_location, dropoff_location } = req.body;

    const vehicle = await Vehicle.findById(vehicle_id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    // Mock distance
    const distance = 10;
    const estimated_fare = vehicle.base_fare + (distance * vehicle.per_km_rate);

    res.status(200).json({
      success: true,
      data: {
        distance: `${distance} km`,
        estimated_fare,
        base_fare: vehicle.base_fare,
        per_km_rate: vehicle.per_km_rate
      }
    });
  } catch (error) {
    console.error("Estimate Error:", error);
    res.status(500).json({ success: false, message: 'Server error calculating estimate' });
  }
};
