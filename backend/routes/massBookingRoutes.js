const express = require('express');
const router = express.Router();
const { createMassBooking, getMyMassBookings, getMassBookingById, updatePaymentStatus } = require('../controllers/massBookingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createMassBooking);

router.route('/my-bookings')
  .get(protect, getMyMassBookings);

router.route('/:id')
  .get(protect, getMassBookingById);

router.route('/:id/payment')
  .put(protect, updatePaymentStatus);

module.exports = router;
