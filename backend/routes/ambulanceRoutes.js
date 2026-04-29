const express = require('express');
const router = express.Router();
const { createAmbulanceRequest, getMyAmbulanceRequests, getAmbulanceRequestById, updatePaymentStatus } = require('../controllers/ambulanceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createAmbulanceRequest);

router.route('/my-requests')
  .get(protect, getMyAmbulanceRequests);

router.route('/:id')
  .get(protect, getAmbulanceRequestById);

router.route('/:id/payment')
  .put(protect, updatePaymentStatus);

module.exports = router;
