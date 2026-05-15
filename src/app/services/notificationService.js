const Notification = require("../models/notificationModel");

class NotificationService {
	async createNotification(notificationData) {
		try {
			const notification = new Notification(notificationData);
			await notification.save();
			return notification;
		} catch (error) {
			throw new Error(`Error creating notification: ${error.message}`);
		}
	}

	async getNotificationsByUser(userId, filters = {}) {
		try {
			const query = {
				user: userId,
				"deleted.status": false,
				...filters
			};

			const notifications = await Notification.find(query)
				.populate("createdBy", "fName lName email profileImg")
				.sort({ createdAt: -1 });

			return notifications;
		} catch (error) {
			throw new Error(`Error fetching notifications: ${error.message}`);
		}
	}

	async markAsRead(notificationId) {
		try {
			const notification = await Notification.findByIdAndUpdate(
				notificationId,
				{ isRead: true },
				{ new: true }
			);

			return notification;
		} catch (error) {
			throw new Error(`Error marking notification as read: ${error.message}`);
		}
	}

	async markAllAsRead(userId) {
		try {
			await Notification.updateMany(
				{ user: userId, isRead: false },
				{ isRead: true }
			);

			return true;
		} catch (error) {
			throw new Error(`Error marking all notifications as read: ${error.message}`);
		}
	}

	async deleteNotification(notificationId, userId) {
		try {
			const notification = await Notification.findByIdAndUpdate(
				notificationId,
				{
					"deleted.status": true,
					"deleted.at": Date.now(),
					"deleted.by": userId
				},
				{ new: true }
			);

			return notification;
		} catch (error) {
			throw new Error(`Error deleting notification: ${error.message}`);
		}
	}

	async getUnreadCount(userId) {
		try {
			const count = await Notification.countDocuments({
				user: userId,
				isRead: false,
				"deleted.status": false
			});

			return count;
		} catch (error) {
			throw new Error(`Error fetching unread count: ${error.message}`);
		}
	}

	async notifyProjectMembers(projectId, notificationData, excludeUserId = null) {
		try {
			const Project = require("../models/projectModel");
			const project = await Project.findById(projectId);

			if (!project) {
				throw new Error("Project not found");
			}

			const members = project.members.filter(m => m.toString() !== excludeUserId);

			const notifications = members.map(memberId => ({
				user: memberId,
				...notificationData
			}));

			await Notification.insertMany(notifications);
			return notifications;
		} catch (error) {
			throw new Error(`Error notifying project members: ${error.message}`);
		}
	}
}

module.exports = new NotificationService();
