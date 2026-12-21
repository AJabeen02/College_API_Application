
const express = require('express');
const router = express.Router();

const departmentController = require('../controller/Department.controller');

// Create Department
router.post('/', departmentController.addDepartment);

// Get All Departments
router.get('/', departmentController.getDepartments);

// Get Department By ID
router.get('/:id', departmentController.getDepartmentById);

// Update Department
router.put('/:id', departmentController.updateDepartment);

// Delete Department
router.delete('/:id', departmentController.deleteDepartment);

module.exports = router;
