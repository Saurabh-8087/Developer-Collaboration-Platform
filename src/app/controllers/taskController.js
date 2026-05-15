const Task = require("../models/taskModel");
const Project = require("../models/projectModel");
const Notification = require("../models/notificationModel");

exports.createTask = async (req, res) => {
	try {
		const { title, description, projectId, assignedTo, priority, dueDate, labels } = req.body;
		const userId = req.user.id;

		if (!title || !projectId) {
			return res.status(400).json({
				status: 400,
				msg: "Title and Project ID are required",
				data: null
			});
		}

		const project = await Project.findById(projectId);

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		const isMember = project.members.some(m => m.toString() === userId);
		const isOwner = project.owner.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this project",
				data: null
			});
		}

		const task = new Task({
			title,
			description,
			project: projectId,
			assignedTo: assignedTo || null,
			createdBy: userId,
			priority: priority || "medium",
			dueDate: dueDate || null,
			labels: labels || []
		});

		await task.save();

		project.tasks.push(task._id);
		await project.save();

		if (assignedTo) {
			const notification = new Notification({
				user: assignedTo,
				type: "task_assigned",
				message: `You have been assigned to task "${task.title}"`,
				relatedId: task._id,
				relatedModel: "Task",
				createdBy: userId
			});

			await notification.save();
		}

		const populatedTask = await task.populate([
			{ path: "project", select: "title" },
			{ path: "assignedTo", select: "fName lName email profileImg" },
			{ path: "createdBy", select: "fName lName email profileImg" }
		]);

		res.status(201).json({
			status: 201,
			msg: "Task created successfully",
			data: populatedTask
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getProjectTasks = async (req, res) => {
	try {
		const { projectId } = req.params;
		const { status, priority } = req.query;
		const userId = req.user.id;

		const project = await Project.findById(projectId);

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		const isMember = project.members.some(m => m.toString() === userId);
		const isOwner = project.owner.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this project",
				data: null
			});
		}

		let filter = {
			project: projectId,
			"deleted.status": false
		};

		if (status) {
			filter.status = status;
		}

		if (priority) {
			filter.priority = priority;
		}

		const tasks = await Task.find(filter)
			.populate("project", "title")
			.populate("assignedTo", "fName lName email profileImg")
			.populate("createdBy", "fName lName email profileImg")
			.sort({ createdAt: -1 });

		res.status(200).json({
			status: 200,
			msg: "Tasks fetched successfully",
			data: tasks
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getTaskById = async (req, res) => {
	try {
		const { taskId } = req.params;
		const userId = req.user.id;

		const task = await Task.findById(taskId)
			.populate("project", "title")
			.populate("assignedTo", "fName lName email profileImg")
			.populate("createdBy", "fName lName email profileImg")
			.populate({
				path: "comments",
				populate: { path: "user", select: "fName lName email profileImg" }
			});

		if (!task) {
			return res.status(404).json({
				status: 404,
				msg: "Task not found",
				data: null
			});
		}

		const project = await Project.findById(task.project._id);
		const isMember = project.members.some(m => m.toString() === userId);
		const isOwner = project.owner.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this task",
				data: null
			});
		}

		res.status(200).json({
			status: 200,
			msg: "Task fetched successfully",
			data: task
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.updateTask = async (req, res) => {
	try {
		const { taskId } = req.params;
		const { title, description, priority, dueDate, labels } = req.body;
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

		if (title) task.title = title;
		if (description) task.description = description;
		if (priority) task.priority = priority;
		if (dueDate) task.dueDate = dueDate;
		if (labels) task.labels = labels;
		task.updatedBy = userId;

		await task.save();

		const updatedTask = await task.populate([
			{ path: "project", select: "title" },
			{ path: "assignedTo", select: "fName lName email profileImg" },
			{ path: "createdBy", select: "fName lName email profileImg" }
		]);

		res.status(200).json({
			status: 200,
			msg: "Task updated successfully",
			data: updatedTask
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.updateTaskStatus = async (req, res) => {
	try {
		const { taskId } = req.params;
		const { status } = req.body;
		const userId = req.user.id;

		if (!status) {
			return res.status(400).json({
				status: 400,
				msg: "Status is required",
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

		task.status = status;
		task.updatedBy = userId;

		await task.save();

		if (task.assignedTo) {
			const notification = new Notification({
				user: task.assignedTo,
				type: "status_updated",
				message: `Task "${task.title}" status updated to ${status}`,
				relatedId: task._id,
				relatedModel: "Task",
				createdBy: userId
			});

			await notification.save();
		}

		const updatedTask = await task.populate([
			{ path: "project", select: "title" },
			{ path: "assignedTo", select: "fName lName email profileImg" },
			{ path: "createdBy", select: "fName lName email profileImg" }
		]);

		res.status(200).json({
			status: 200,
			msg: "Task status updated successfully",
			data: updatedTask
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.deleteTask = async (req, res) => {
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
		const isOwner = project.owner.toString() === userId;

		if (!isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "Only project owner can delete tasks",
				data: null
			});
		}

		task.deleted.status = true;
		task.deleted.at = Date.now();
		task.deleted.by = userId;

		await task.save();

		project.tasks = project.tasks.filter(t => t.toString() !== taskId);
		await project.save();

		res.status(200).json({
			status: 200,
			msg: "Task deleted successfully",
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
