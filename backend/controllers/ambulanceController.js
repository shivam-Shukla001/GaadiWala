const AmbulanceRequest = require('../models/AmbulanceRequest');

const PRIORITY_SURCHARGE = {
  low: 0,
  medium: 500,
  high: 1500,
  critical: 3000
};

// @desc    Create an ambulance request
// @route   POST /api/ambulance
// @access  Private
const createAmbulanceRequest = async (req, res) => {
  try {
    const { currentLocation, hospitalDestination, emergencyType, patientDetails, priorityLevel, distance } = req.body;

    const dist = parseFloat(distance) || 5; // Default 5km if not provided
    const surcharge = PRIORITY_SURCHARGE[priorityLevel] || 0;
    
    // Formula: Base Emergency Fee (1000) + (Distance * 20) + Priority Surcharge
    const estimatedFare = Math.round(1000 + (dist * 20) + surcharge);

    const ambulanceReq = new AmbulanceRequest({
      user: req.user._id,
      currentLocation,
      hospitalDestination,
      emergencyType,
      patientDetails,
      priorityLevel,
      distance: dist,
      estimatedFare,
    });

    const createdRequest = await ambulanceReq.save();
    res.status(201).json(createdRequest);
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Invalid ambulance request data');
  }
};

// @desc    Get logged in user ambulance requests
// @route   GET /api/ambulance/my-requests
// @access  Private
const getMyAmbulanceRequests = async (req, res) => {
  try {
    const requests = await AmbulanceRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Error fetching ambulance requests');
  }
};

// @desc    Get ambulance request by ID
// @route   GET /api/ambulance/:id
// @access  Private
const getAmbulanceRequestById = async (req, res) => {
  try {
    const request = await AmbulanceRequest.findById(req.params.id);
    if (request) {
      if (request.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized');
      }
      res.json(request);
    } else {
      res.status(404);
      throw new Error('Request not found');
    }
  } catch (error) {
    res.status(404);
    throw new Error(error.message || 'Request not found');
  }
};

// @desc    Update payment status
// @route   PUT /api/ambulance/:id/payment
// @access  Private
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentMethod, paymentStatus } = req.body;
    const request = await AmbulanceRequest.findById(req.params.id);

    if (request) {
      request.paymentMethod = paymentMethod;
      request.paymentStatus = paymentStatus;
      request.status = 'ongoing'; // Dispatch immediately
      
      const updatedRequest = await request.save();
      res.json(updatedRequest);
    } else {
      res.status(404);
      throw new Error('Request not found');
    }
  } catch (error) {
    res.status(400);
    throw new Error(error.message || 'Error updating payment');
  }
};

module.exports = {
  createAmbulanceRequest,
  getMyAmbulanceRequests,
  getAmbulanceRequestById,
  updatePaymentStatus
};
