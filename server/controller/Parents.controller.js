const Parents = require('../schemas/Parents');

// Create Parent
exports.createParent = async (req, res) => {
    try {
        const parent = new Parents(req.body);
        await parent.save();

        res.status(201).json(parent);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Parents
exports.getParents = async (req, res) => {
    try {
        const parents = await Parents.find().populate('student');

        res.status(200).json(parents);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get Parent By ID
exports.getParentById = async (req, res) => {
    try {
        const parent = await Parents.findById(req.params.id)
            .populate('student');

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json(parent);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Parent
exports.updateParent = async (req, res) => {
    try {
        const parent = await Parents.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json(parent);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Parent
exports.deleteParent = async (req, res) => {
    try {
        const parent = await Parents.findByIdAndDelete(req.params.id);

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json({ message: 'Parent deleted successfully' });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};