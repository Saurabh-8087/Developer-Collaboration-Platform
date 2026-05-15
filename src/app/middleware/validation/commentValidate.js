const { body, param, validationResult } = require("express-validator");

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

exports.valAddComment = [
	body("taskId")
		.notEmpty()
		.withMessage("Task ID is required")
		.isMongoId()
		.withMessage("Invalid task ID"),
	body("message")
		.trim()
		.notEmpty()
		.withMessage("Message is required")
		.isLength({ min: 1, max: 1000 })
		.withMessage("Message must be between 1 and 1000 characters"),
	handleValidationErrors
];

exports.valUpdateComment = [
	param("commentId")
		.isMongoId()
		.withMessage("Invalid comment ID"),
	body("message")
		.trim()
		.notEmpty()
		.withMessage("Message is required")
		.isLength({ min: 1, max: 1000 })
		.withMessage("Message must be between 1 and 1000 characters"),
	handleValidationErrors
];

exports.valDeleteComment = [
	param("commentId")
		.isMongoId()
		.withMessage("Invalid comment ID"),
	handleValidationErrors
];

exports.valGetTaskComments = [
	param("taskId")
		.isMongoId()
		.withMessage("Invalid task ID"),
	handleValidationErrors
];
