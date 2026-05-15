const Notification = require("../models/notificationModel");

exports.getNotifications = async (req, res) => {
	try {
		const userId = req.user.id;
		const { isRead } = req.query;

		let filter = {
			user: userId,
			"deleted.status": false
		};

		if (isRead !== undefined) {
			filter.isRead = isRead === "true";
		}

		const notifications = await Notification.find(filter)
			.populate("createdBy", "fName lName email profileImg")
			.sort({ createdAt: -1 });

		res.status(200).json({
			status: 200,
			msg: "Notifications fetched successfully",
			data: notifications
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.markNotificationRead = async (req, res) => {
	try {
		const { notificationId } = req.params;
		const userId = req.user.id;

		const notification = await Notification.findById(notificationId);

		if (!notification) {
			return res.status(404).json({
				status: 404,
				msg: "Notification not found",
				data: null
			});
		}

		if (notification.user.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "You can only mark your own notifications",
				data: null
			});
		}

		notification.isRead = true;
		await notification.save();

		res.status(200).json({
			status: 200,
			msg: "Notification marked as read",
			data: notification
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.markAllNotificationsRead = async (req, res) => {
	try {
		const userId = req.user.id;

		await Notification.updateMany(
			{ user: userId, isRead: false },
			{ isRead: true }
		);

		res.status(200).json({
			status: 200,
			msg: "All notifications marked as read",
			data: null
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.deleteNotification = async (req, res) => {
	try {
		const { notificationId } = req.params;
		const userId = req.user.id;

		const notification = await Notification.findById(notificationId);

		if (!notification) {
			return res.status(404).json({
				status: 404,
				msg: "Notification not found",
				data: null
			});
		}

		if (notification.user.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "You can only delete your own notifications",
				data: null
			});
		}

		notification.deleted.status = true;
		notification.deleted.at = Date.now();
		notification.deleted.by = userId;

		await notification.save();

		res.status(200).json({
			status: 200,
			msg: "Notification deleted successfully",
			data: null
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getUnreadCount = async (req, res) => {
	try {
		const userId = req.user.id;

		const count = await Notification.countDocuments({
			user: userId,
			isRead: false,
			"deleted.status": false
		});

		res.status(200).json({
			status: 200,
			msg: "Unread count fetched successfully",
			data: { count }
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};
