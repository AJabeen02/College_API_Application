
const express = require('express');
const router = express.Router();

const authController = require('../controller/Auth.controller');
const upload = require('../middleware/Upload');

// Registration with profile photo
router.post(
    '/register',
    upload.single('profilePhoto'),
    authController.register
);

// Login
router.post('/login', authController.login);

module.exports = router;
