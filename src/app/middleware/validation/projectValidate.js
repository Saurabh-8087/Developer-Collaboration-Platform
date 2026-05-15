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

exports.valCreateProject = [
	body("title")
		.trim()
		.notEmpty()
		.withMessage("Title is required")
		.isLength({ min: 3, max: 100 })
		.withMessage("Title must be between 3 and 100 characters"),
	body("description")
		.optional()
		.trim()
		.isLength({ max: 500 })
		.withMessage("Description must not exceed 500 characters"),
	body("techStack")
		.optional()
		.isArray()
		.withMessage("Tech stack must be an array"),
	handleValidationErrors
];

exports.valUpdateProject = [
	param("projectId")
		.isMongoId()
		.withMessage("Invalid project ID"),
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
	body("techStack")
		.optional()
		.isArray()
		.withMessage("Tech stack must be an array"),
	body("status")
		.optional()
		.isIn(["active", "completed", "archived"])
		.withMessage("Invalid status"),
	handleValidationErrors
];

exports.valAddMember = [
	param("projectId")
		.isMongoId()
		.withMessage("Invalid project ID"),
	body("userId")
		.notEmpty()
		.withMessage("User ID is required")
		.isMongoId()
		.withMessage("Invalid user ID"),
	handleValidationErrors
];

exports.valRemoveMember = [
	param("projectId")
		.isMongoId()
		.withMessage("Invalid project ID"),
	param("memberId")
		.isMongoId()
		.withMessage("Invalid member ID"),
	handleValidationErrors
];

exports.valGetProject = [
	param("projectId")
		.isMongoId()
		.withMessage("Invalid project ID"),
	handleValidationErrors
];

exports.valGetProjectList = [
	query("status")
		.optional()
		.isIn(["active", "completed", "archived"])
		.withMessage("Invalid status"),
	handleValidationErrors
];
