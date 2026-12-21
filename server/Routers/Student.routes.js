
const express = require('express');
const router = express.Router();

const studentController = require('../controller/Student.controller');

// Create Student
router.post('/', studentController.createStudent);

// Get All Students
router.get('/', studentController.getStudents);

// Get Student By ID
router.get('/:id', studentController.getStudentById);

// Update Student
router.put('/:id', studentController.updateStudent);

// Delete Student
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
