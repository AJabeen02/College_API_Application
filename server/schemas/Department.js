
const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    code: {
        type: String,
        required: true
    },

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student"
    },

    staff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Staff"
    }
});

const Department = mongoose.model(
    "Department",
    departmentSchema
);

// Export Department Model
module.exports = Department;
