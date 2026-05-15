const notificationController = require("../app/controllers/notificationController");
const notificationValidation = require("../app/middleware/validation/notificationValidate");

module.exports = function (router, auth) {
	router.get("/notification/list", auth.verifyToken, notificationValidation.valGetNotifications, notificationController.getNotifications);
	router.patch("/notification/:notificationId/read", auth.verifyToken, notificationValidation.valMarkNotificationRead, notificationController.markNotificationRead);
	router.patch("/notification/mark-all/read", auth.verifyToken, notificationController.markAllNotificationsRead);
	router.delete("/notification/:notificationId", auth.verifyToken, notificationValidation.valDeleteNotification, notificationController.deleteNotification);
	router.get("/notification/unread/count", auth.verifyToken, notificationController.getUnreadCount);
};
