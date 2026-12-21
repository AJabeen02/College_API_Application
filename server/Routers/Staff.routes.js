const express = require('express');
const router = express.Router();

const staffController = require('../controller/Staff.controller');

// Create Staff
router.post('/', staffController.createStaff);

// Get All Staff
router.get('/', staffController.getStaff);

// Get Staff By ID
router.get('/:id', staffController.getStaffById);

// Update Staff
router.put('/:id', staffController.updateStaff);

// Delete Staff
router.delete('/:id', staffController.deleteStaff);

module.exports = router;