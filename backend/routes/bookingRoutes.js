const express = require('express');
const router = express.Router();
const { 
  createBooking, 
  getMyBookings, 
  getProviderRequests, 
  updateBookingStatus,
  getEstimate
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.post('/estimate', getEstimate);
router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/provider-requests', protect, getProviderRequests);
router.put('/:id/status', protect, updateBookingStatus);

module.exports = router;
