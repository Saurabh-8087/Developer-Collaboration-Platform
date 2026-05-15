const { param, query, validationResult } = require("express-validator");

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

exports.valGetNotifications = [
	query("isRead")
		.optional()
		.isIn(["true", "false"])
		.withMessage("isRead must be true or false"),
	handleValidationErrors
];

exports.valMarkNotificationRead = [
	param("notificationId")
		.isMongoId()
		.withMessage("Invalid notification ID"),
	handleValidationErrors
];

exports.valDeleteNotification = [
	param("notificationId")
		.isMongoId()
		.withMessage("Invalid notification ID"),
	handleValidationErrors
];
