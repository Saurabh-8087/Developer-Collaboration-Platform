const Comment = require("../models/commentModel");
const Task = require("../models/taskModel");
const Project = require("../models/projectModel");
const Notification = require("../models/notificationModel");

exports.addComment = async (req, res) => {
	try {
		const { taskId, message } = req.body;
		const userId = req.user.id;

		if (!taskId || !message) {
			return res.status(400).json({
				status: 400,
				msg: "Task ID and message are required",
				data: null
			});
		}

		const task = await Task.findById(taskId);

		if (!task) {
			return res.status(404).json({
				status: 404,
				msg: "Task not found",
				data: null
			});
		}

		const project = await Project.findById(task.project);
		const isMember = project.members.some(m => m.toString() === userId);
		const isOwner = project.owner.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this task",
				data: null
			});
		}

		const comment = new Comment({
			task: taskId,
			user: userId,
			message,
			createdBy: userId
		});

		await comment.save();

		task.comments.push(comment._id);
		await task.save();

		if (task.assignedTo && task.assignedTo.toString() !== userId) {
			const notification = new Notification({
				user: task.assignedTo,
				type: "comment_added",
				message: `New comment on task "${task.title}"`,
				relatedId: comment._id,
				relatedModel: "Comment",
				createdBy: userId
			});

			await notification.save();
		}

		const populatedComment = await comment.populate("user", "fName lName email profileImg");

		res.status(201).json({
			status: 201,
			msg: "Comment added successfully",
			data: populatedComment
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getTaskComments = async (req, res) => {
	try {
		const { taskId } = req.params;
		const userId = req.user.id;

		const task = await Task.findById(taskId);

		if (!task) {
			return res.status(404).json({
				status: 404,
				msg: "Task not found",
				data: null
			});
		}

		const project = await Project.findById(task.project);
		const isMember = project.members.some(m => m.toString() === userId);
		const isOwner = project.owner.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this task",
				data: null
			});
		}

		const comments = await Comment.find({
			task: taskId,
			"deleted.status": false
		})
			.populate("user", "fName lName email profileImg")
			.sort({ createdAt: 1 });

		res.status(200).json({
			status: 200,
			msg: "Comments fetched successfully",
			data: comments
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.updateComment = async (req, res) => {
	try {
		const { commentId } = req.params;
		const { message } = req.body;
		const userId = req.user.id;

		if (!message) {
			return res.status(400).json({
				status: 400,
				msg: "Message is required",
				data: null
			});
		}

		const comment = await Comment.findById(commentId);

		if (!comment) {
			return res.status(404).json({
				status: 404,
				msg: "Comment not found",
				data: null
			});
		}

		if (comment.user.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "You can only edit your own comments",
				data: null
			});
		}

		comment.message = message;
		comment.updatedBy = userId;

		await comment.save();

		const updatedComment = await comment.populate("user", "fName lName email profileImg");

		res.status(200).json({
			status: 200,
			msg: "Comment updated successfully",
			data: updatedComment
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.deleteComment = async (req, res) => {
	try {
		const { commentId } = req.params;
		const userId = req.user.id;

		const comment = await Comment.findById(commentId);

		if (!comment) {
			return res.status(404).json({
				status: 404,
				msg: "Comment not found",
				data: null
			});
		}

		if (comment.user.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "You can only delete your own comments",
				data: null
			});
		}

		comment.deleted.status = true;
		comment.deleted.at = Date.now();
		comment.deleted.by = userId;

		await comment.save();

		res.status(200).json({
			status: 200,
			msg: "Comment deleted successfully",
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
