const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');

const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const MassBooking = require('../models/MassBooking');
const AmbulanceRequest = require('../models/AmbulanceRequest');

// All admin routes require protect and adminOnly middleware
router.use(protect, adminOnly);

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalVehicles = await Vehicle.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalMassBookings = await MassBooking.countDocuments();
    const totalAmbulanceRequests = await AmbulanceRequest.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalVehicles,
        totalBookings,
        totalMassBookings,
        totalAmbulanceRequests
      }
    });
  } catch (error) {
    console.error('Admin Stats Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching stats' });
  }
});

// @desc    Get all users
// @route   GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) {
    console.error('Admin Users Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching users' });
  }
});

// @desc    Get all vehicles
// @route   GET /api/admin/vehicles
router.get('/vehicles', async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate('owner', 'name email').sort('-createdAt');
    res.status(200).json({ success: true, count: vehicles.length, data: vehicles });
  } catch (error) {
    console.error('Admin Vehicles Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching vehicles' });
  }
});

// @desc    Add a vehicle (admin)
// @route   POST /api/admin/vehicles
router.post('/vehicles', async (req, res) => {
  try {
    // Force owner to be admin if not specified
    const vehicleData = { ...req.body, owner: req.user._id };
    const vehicle = await Vehicle.create(vehicleData);
    res.status(201).json({ success: true, data: vehicle });
  } catch (error) {
    console.error('Admin Create Vehicle Error:', error);
    res.status(500).json({ success: false, message: 'Server error creating vehicle' });
  }
});

// @desc    Delete a vehicle (admin)
// @route   DELETE /api/admin/vehicles/:id
router.delete('/vehicles/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }
    await vehicle.deleteOne();
    res.status(200).json({ success: true, message: 'Vehicle deleted' });
  } catch (error) {
    console.error('Admin Delete Vehicle Error:', error);
    res.status(500).json({ success: false, message: 'Server error deleting vehicle' });
  }
});

// @desc    Get standard bookings
// @route   GET /api/admin/bookings
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('customer', 'name email')
      .populate('vehicle', 'brand model type')
      .sort('-createdAt');
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error('Admin Bookings Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching bookings' });
  }
});

// @desc    Get mass bookings
// @route   GET /api/admin/mass-bookings
router.get('/mass-bookings', async (req, res) => {
  try {
    const bookings = await MassBooking.find()
      .populate('user', 'name email')
      .sort('-createdAt');
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error('Admin Mass Bookings Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching mass bookings' });
  }
});

// @desc    Get ambulance requests
// @route   GET /api/admin/ambulance-requests
router.get('/ambulance-requests', async (req, res) => {
  try {
    const requests = await AmbulanceRequest.find()
      .populate('user', 'name email')
      .sort('-createdAt');
    res.status(200).json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    console.error('Admin Ambulance Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching ambulance requests' });
  }
});

// @desc    Get aggregated payments
// @route   GET /api/admin/payments
router.get('/payments', async (req, res) => {
  try {
    // Fetch from all booking sources
    // Note: standard booking uses 'status' and 'total_fare', it doesn't have paymentStatus by default.
    // We'll safely check for total_fare
    const stdBookings = await Booking.find({ total_fare: { $exists: true } })
      .populate('customer', 'name email')
      .select('status total_fare createdAt customer');
      
    const massBookings = await MassBooking.find({ paymentStatus: { $exists: true } })
      .populate('user', 'name email')
      .select('paymentStatus totalFare paymentMethod createdAt user');
      
    const ambRequests = await AmbulanceRequest.find({ paymentStatus: { $exists: true } })
      .populate('user', 'name email')
      .select('paymentStatus totalFare paymentMethod createdAt user');

    // Normalize
    const payments = [
      ...stdBookings.map(b => ({
        id: b._id,
        type: 'Standard Booking',
        amount: b.total_fare,
        status: b.status, // mapping standard status to payment status for display
        method: 'N/A',
        date: b.createdAt,
        user: b.customer
      })),
      ...massBookings.map(b => ({
        id: b._id,
        type: 'Mass Booking',
        amount: b.totalFare,
        status: b.paymentStatus,
        method: b.paymentMethod || 'N/A',
        date: b.createdAt,
        user: b.user
      })),
      ...ambRequests.map(b => ({
        id: b._id,
        type: 'Ambulance Request',
        amount: b.totalFare,
        status: b.paymentStatus,
        method: b.paymentMethod || 'N/A',
        date: b.createdAt,
        user: b.user
      }))
    ];

    // Sort by date descending
    payments.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.status(200).json({ success: true, count: payments.length, data: payments });
  } catch (error) {
    console.error('Admin Payments Error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching payments' });
  }
});

module.exports = router;
