const { body, param, query, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({
			status: 400,
			msg: "Validation error",
			data: errors.array()
		});
	}
	next();
};

exports.valCreateTask = [
	body("title")
		.trim()
		.notEmpty()
		.withMessage("Title is required")
		.isLength({ min: 3, max: 100 })
		.withMessage("Title must be between 3 and 100 characters"),
	body("projectId")
		.notEmpty()
		.withMessage("Project ID is required")
		.isMongoId()
		.withMessage("Invalid project ID"),
	body("description")
		.optional()
		.trim()
		.isLength({ max: 500 })
		.withMessage("Description must not exceed 500 characters"),
	body("assignedTo")
		.optional()
		.isMongoId()
		.withMessage("Invalid assigned user ID"),
	body("priority")
		.optional()
		.isIn(["low", "medium", "high"])
		.withMessage("Invalid priority"),
	body("dueDate")
		.optional()
		.isISO8601()
		.withMessage("Invalid due date"),
	body("labels")
		.optional()
		.isArray()
		.withMessage("Labels must be an array"),
	handleValidationErrors
];

exports.valUpdateTask = [
	param("taskId")
		.isMongoId()
		.withMessage("Invalid task ID"),
	body("title")
		.optional()
		.trim()
		.isLength({ min: 3, max: 100 })
		.withMessage("Title must be between 3 and 100 characters"),
	body("description")
		.optional()
		.trim()
		.isLength({ max: 500 })
		.withMessage("Description must not exceed 500 characters"),
	body("priority")
		.optional()
		.isIn(["low", "medium", "high"])
		.withMessage("Invalid priority"),
	body("dueDate")
		.optional()
		.isISO8601()
		.withMessage("Invalid due date"),
	body("labels")
		.optional()
		.isArray()
		.withMessage("Labels must be an array"),
	handleValidationErrors
];

exports.valUpdateTaskStatus = [
	param("taskId")
		.isMongoId()
		.withMessage("Invalid task ID"),
	body("status")
		.notEmpty()
		.withMessage("Status is required")
		.isIn(["todo", "in-progress", "done"])
		.withMessage("Invalid status"),
	handleValidationErrors
];

exports.valGetProjectTasks = [
	param("projectId")
		.isMongoId()
		.withMessage("Invalid project ID"),
	query("status")
		.optional()
		.isIn(["todo", "in-progress", "done"])
		.withMessage("Invalid status"),
	query("priority")
		.optional()
		.isIn(["low", "medium", "high"])
		.withMessage("Invalid priority"),
	handleValidationErrors
];

exports.valGetTask = [
	param("taskId")
		.isMongoId()
		.withMessage("Invalid task ID"),
	handleValidationErrors
];
