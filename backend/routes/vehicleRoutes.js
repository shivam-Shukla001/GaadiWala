const express = require('express');
const router = express.Router();
const { 
  addVehicle, 
  getVehicles, 
  getVehicleById, 
  updateVehicle, 
  deleteVehicle 
} = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');

// Route to add a vehicle (Protected)
router.post('/', protect, addVehicle);

// Route to get all vehicles (Public)
router.get('/', getVehicles);

// Route to get a single vehicle by ID (Public)
router.get('/:id', getVehicleById);

// Route to update a vehicle (Protected, Owner Only)
router.put('/:id', protect, updateVehicle);

// Route to delete a vehicle (Protected, Owner Only)
router.delete('/:id', protect, deleteVehicle);

module.exports = router;
