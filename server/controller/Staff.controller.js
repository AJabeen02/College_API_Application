const Staff = require('../schemas/Staff');

// Create Staff
exports.createStaff = async (req, res) => {
    try {
        const staff = new Staff(req.body);
        await staff.save();

        res.status(201).json(staff);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Staff
exports.getStaff = async (req, res) => {
    try {
        const staff = await Staff.find();

        res.status(200).json(staff);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get Staff By ID
exports.getStaffById = async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id);

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json(staff);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Staff
exports.updateStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json(staff);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Staff
exports.deleteStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndDelete(req.params.id);

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.status(200).json({ message: 'Staff deleted successfully' });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};