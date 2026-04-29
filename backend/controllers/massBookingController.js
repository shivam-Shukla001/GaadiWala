const MassBooking = require('../models/MassBooking');

const VEHICLE_MULTIPLIERS = {
  van: 1.0,
  traveller: 1.2,
  mini_bus: 1.5,
  fleet_suv: 1.8,
  bus: 2.0
};

// @desc    Create a mass booking request
// @route   POST /api/mass-bookings
// @access  Private
const createMassBooking = async (req, res) => {
  try {
    const { pickup, destination, date, passengersCount, vehicleType, contactDetails, distance } = req.body;

    const dist = parseFloat(distance) || 10; // Default to 10km if not provided
    const multiplier = VEHICLE_MULTIPLIERS[vehicleType] || 1.0;
    
    // Formula: Base (500) + (Distance * 15) + (Passengers * 50) * Multiplier
    const baseFare = 500;
    const distanceFare = dist * 15;
    const passengerFare = passengersCount * 50;
    const estimatedFare = Math.round((baseFare + distanceFare + passengerFare) * multiplier);

    const massBooking = new MassBooking({
      user: req.user._id,
      pickup,
      destination,
      date,
      passengersCount,
      vehicleType,
      contactDetails,
      distance: dist,
      estimatedFare,
    });

    const createdBooking = await massBooking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Invalid mass booking data');
  }
};

// @desc    Get logged in user mass bookings
// @route   GET /api/mass-bookings/my-bookings
// @access  Private
const getMyMassBookings = async (req, res) => {
  try {
    const bookings = await MassBooking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Error fetching mass bookings');
  }
};

// @desc    Get mass booking by ID
// @route   GET /api/mass-bookings/:id
// @access  Private
const getMassBookingById = async (req, res) => {
  try {
    const booking = await MassBooking.findById(req.params.id);
    if (booking) {
      // Check ownership
      if (booking.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized to view this booking');
      }
      res.json(booking);
    } else {
      res.status(404);
      throw new Error('Booking not found');
    }
  } catch (error) {
    res.status(404);
    throw new Error(error.message || 'Booking not found');
  }
};

// @desc    Update payment status
// @route   PUT /api/mass-bookings/:id/payment
// @access  Private
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentMethod, paymentStatus } = req.body;
    const booking = await MassBooking.findById(req.params.id);

    if (booking) {
      booking.paymentMethod = paymentMethod;
      booking.paymentStatus = paymentStatus;
      booking.status = 'accepted'; // Update status upon payment
      
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404);
      throw new Error('Booking not found');
    }
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Error updating payment');
  }
};

module.exports = {
  createMassBooking,
  getMyMassBookings,
  getMassBookingById,
  updatePaymentStatus
};
