
const Department = require('../schemas/Department.js');

// Create Department
exports.addDepartment = async (req, res) => {
    try {
        console.log("Received Data:", req.body);

        const department = new Department({
            name: req.body.name,
            code: req.body.code,
            student: req.body.student,
            staff: req.body.staff
        });

        const savedDepartment = await department.save();

        res.status(201).json({
            message: "Department saved successfully",
            data: savedDepartment
        });

    } catch (error) {
        console.log("Department Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Get All Departments
exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.find();

        res.status(200).json(departments);

    } catch (error) {
        console.log("Get Departments Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Get Department By ID
exports.getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findById(req.params.id);

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json(department);

    } catch (error) {
        console.log("Get Department By ID Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Update Department
exports.updateDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json({
            message: "Department updated successfully",
            data: department
        });

    } catch (error) {
        console.log("Update Department Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Delete Department
exports.deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(
            req.params.id
        );

        if (!department) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.status(200).json({
            message: "Department deleted successfully"
        });

    } catch (error) {
        console.log("Delete Department Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};
