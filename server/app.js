
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use('/uploads', express.static(
    path.join(__dirname, 'uploads')
));
app.use(cors());
app.use(express.json());

// Import Routes
const studentRoutes = require('./Routers/student.routes.js');
const staffRoutes = require('./Routers/Staff.routes.js');
const parentRoutes = require('./Routers/Parents.routes.js');
const departmentRoutes = require('./Routers/Department.routes.js');
const authRoutes = require('./Routers/Auth.routes.js');

// Check Routes
console.log("Student:", typeof studentRoutes);
console.log("Staff:", typeof staffRoutes);
console.log("Parent:", typeof parentRoutes);
console.log("Department:", typeof departmentRoutes);
console.log("Auth:", typeof authRoutes);

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/parents', parentRoutes);
app.use('/api/departments', departmentRoutes);

// Default Route
app.get('/', (req, res) => {
    res.send('College Management API is running');
});

// MongoDB Connection
const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err.message);
    });
