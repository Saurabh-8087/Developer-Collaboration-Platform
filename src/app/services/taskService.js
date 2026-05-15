const Task = require("../models/taskModel");
const Project = require("../models/projectModel");

class TaskService {
	async createTask(taskData, userId) {
		try {
			const task = new Task({
				...taskData,
				createdBy: userId
			});

			await task.save();

			const project = await Project.findById(taskData.project);
			if (project) {
				project.tasks.push(task._id);
				await project.save();
			}

			return task;
		} catch (error) {
			throw new Error(`Error creating task: ${error.message}`);
		}
	}

	async getTasksByProject(projectId, filters = {}) {
		try {
			const query = {
				project: projectId,
				"deleted.status": false,
				...filters
			};

			const tasks = await Task.find(query)
				.populate("project", "title")
				.populate("assignedTo", "fName lName email profileImg")
				.populate("createdBy", "fName lName email profileImg")
				.sort({ createdAt: -1 });

			return tasks;
		} catch (error) {
			throw new Error(`Error fetching tasks: ${error.message}`);
		}
	}

	async getTaskById(taskId) {
		try {
			const task = await Task.findById(taskId)
				.populate("project", "title")
				.populate("assignedTo", "fName lName email profileImg")
				.populate("createdBy", "fName lName email profileImg")
				.populate({
					path: "comments",
					populate: { path: "user", select: "fName lName email profileImg" }
				});

			return task;
		} catch (error) {
			throw new Error(`Error fetching task: ${error.message}`);
		}
	}

	async updateTask(taskId, updateData, userId) {
		try {
			const task = await Task.findByIdAndUpdate(
				taskId,
				{
					...updateData,
					updatedBy: userId
				},
				{ new: true }
			)
				.populate("project", "title")
				.populate("assignedTo", "fName lName email profileImg")
				.populate("createdBy", "fName lName email profileImg");

			return task;
		} catch (error) {
			throw new Error(`Error updating task: ${error.message}`);
		}
	}

	async updateTaskStatus(taskId, status, userId) {
		try {
			const task = await Task.findByIdAndUpdate(
				taskId,
				{
					status,
					updatedBy: userId
				},
				{ new: true }
			)
				.populate("project", "title")
				.populate("assignedTo", "fName lName email profileImg")
				.populate("createdBy", "fName lName email profileImg");

			return task;
		} catch (error) {
			throw new Error(`Error updating task status: ${error.message}`);
		}
	}

	async deleteTask(taskId, userId) {
		try {
			const task = await Task.findByIdAndUpdate(
				taskId,
				{
					"deleted.status": true,
					"deleted.at": Date.now(),
					"deleted.by": userId
				},
				{ new: true }
			);

			const project = await Project.findById(task.project);
			if (project) {
				project.tasks = project.tasks.filter(t => t.toString() !== taskId);
				await project.save();
			}

			return task;
		} catch (error) {
			throw new Error(`Error deleting task: ${error.message}`);
		}
	}

	async assignTask(taskId, userId) {
		try {
			const task = await Task.findByIdAndUpdate(
				taskId,
				{ assignedTo: userId },
				{ new: true }
			)
				.populate("project", "title")
				.populate("assignedTo", "fName lName email profileImg")
				.populate("createdBy", "fName lName email profileImg");

			return task;
		} catch (error) {
			throw new Error(`Error assigning task: ${error.message}`);
		}
	}

	async getTasksByUser(userId) {
		try {
			const tasks = await Task.find({
				assignedTo: userId,
				"deleted.status": false
			})
				.populate("project", "title")
				.populate("createdBy", "fName lName email profileImg")
				.sort({ dueDate: 1 });

			return tasks;
		} catch (error) {
			throw new Error(`Error fetching user tasks: ${error.message}`);
		}
	}
}

module.exports = new TaskService();
