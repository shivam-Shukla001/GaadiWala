const Vehicle = require('../models/Vehicle');
const mongoose = require('mongoose');

// @desc    Add a new vehicle
// @route   POST /api/vehicles
// @access  Private
exports.addVehicle = async (req, res) => {
  try {
    const { brand, model, year, price, mileage, condition, description } = req.body;

    if (!brand || !model || !year || !price || !mileage || !condition || !description) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const vehicleData = {
      ...req.body,
      owner: req.user._id,
    };

    const vehicle = await Vehicle.create(vehicleData);

    res.status(201).json({ success: true, message: 'Vehicle added successfully', data: vehicle });
  } catch (error) {
    console.error("Add Vehicle Error:", error.message);
    res.status(500).json({ success: false, message: 'Server error adding vehicle' });
  }
};

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Public
exports.getVehicles = async (req, res) => {
  try {
    const { search, brand, minPrice, maxPrice, category, is_available, sort, page, limit } = req.query;

    // 1. Build Query Object
    let queryObj = {};

    if (category) {
      queryObj.category = category;
    }

    if (is_available !== undefined) {
      queryObj.is_available = is_available === 'true';
    }

    // Search by vehicle name (case-insensitive)
    if (search) {
      queryObj.name = { $regex: search, $options: 'i' };
    }

    // Filter by brand (case-insensitive)
    if (brand) {
      queryObj.brand = { $regex: brand, $options: 'i' };
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      queryObj.price = {};
      if (minPrice) queryObj.price.$gte = Number(minPrice);
      if (maxPrice) queryObj.price.$lte = Number(maxPrice);
    }

    // Initialize Mongoose Query
    let query = Vehicle.find(queryObj).populate('owner', 'name email');

    // 2. Sorting
    if (sort) {
      // transform "price,-createdAt" to "price -createdAt"
      const sortBy = sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      // Default sort by newest
      query = query.sort('-createdAt');
    }

    // 3. Pagination
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    query = query.skip(skip).limit(limitNum);

    // Execute Query
    const vehicles = await query;

    // Get total count for pagination metadata
    const total = await Vehicle.countDocuments(queryObj);

    // Setup pagination details
    const pagination = {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum)
    };

    res.status(200).json({ 
      success: true, 
      message: 'Vehicles fetched successfully', 
      pagination,
      data: vehicles 
    });
  } catch (error) {
    console.error("Get Vehicles Error:", error.message);
    res.status(500).json({ success: false, message: 'Server error fetching vehicles' });
  }
};

// @desc    Get a single vehicle
// @route   GET /api/vehicles/:id
// @access  Public
exports.getVehicleById = async (req, res) => {
  try {
    // Validate ObjectId to prevent mongoose CastErrors
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid vehicle ID format' });
    }

    const vehicle = await Vehicle.findById(req.params.id).populate('owner', 'name email');
    
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    res.status(200).json({ success: true, message: 'Vehicle fetched successfully', data: vehicle });
  } catch (error) {
    console.error("Get Vehicle By ID Error:", error.message);
    res.status(500).json({ success: false, message: 'Server error fetching vehicle' });
  }
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private (Owner only)
exports.updateVehicle = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid vehicle ID format' });
    }

    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    // Check ownership
    // vehicle.owner is an ObjectId, req.user._id is also an ObjectId. Convert both to strings to compare.
    if (vehicle.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'User not authorized to update this vehicle' });
    }

    // Update vehicle
    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Vehicle updated successfully', data: updatedVehicle });
  } catch (error) {
    console.error("Update Vehicle Error:", error.message);
    res.status(500).json({ success: false, message: 'Server error updating vehicle' });
  }
};

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private (Owner only)
exports.deleteVehicle = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid vehicle ID format' });
    }

    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    // Check ownership
    if (vehicle.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'User not authorized to delete this vehicle' });
    }

    // Use deleteOne() because remove() is deprecated in modern Mongoose
    await vehicle.deleteOne();

    res.status(200).json({ success: true, message: 'Vehicle removed successfully' });
  } catch (error) {
    console.error("Delete Vehicle Error:", error.message);
    res.status(500).json({ success: false, message: 'Server error deleting vehicle' });
  }
};
