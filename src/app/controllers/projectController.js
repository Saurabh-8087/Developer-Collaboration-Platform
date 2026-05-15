const Project = require("../models/projectModel");
const User = require("../models/userModel");
const Notification = require("../models/notificationModel");

exports.createProject = async (req, res) => {
	try {
		const { title, description, techStack } = req.body;
		const userId = req.user.id;

		if (!title) {
			return res.status(400).json({
				status: 400,
				msg: "Title is required",
				data: null
			});
		}

		const project = new Project({
			title,
			description,
			techStack: techStack || [],
			owner: userId,
			members: [userId],
			createdBy: userId
		});

		await project.save();

		const populatedProject = await project.populate([
			{ path: "owner", select: "fName lName email profileImg" },
			{ path: "members", select: "fName lName email profileImg" }
		]);

		res.status(201).json({
			status: 201,
			msg: "Project created successfully",
			data: populatedProject
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getAllProjects = async (req, res) => {
	try {
		const userId = req.user.id;
		const { status } = req.query;

		let filter = {
			$or: [
				{ owner: userId },
				{ members: userId }
			],
			"deleted.status": false
		};

		if (status) {
			filter.status = status;
		}

		const projects = await Project.find(filter)
			.populate("owner", "fName lName email profileImg")
			.populate("members", "fName lName email profileImg")
			.populate("tasks")
			.sort({ createdAt: -1 });

		res.status(200).json({
			status: 200,
			msg: "Projects fetched successfully",
			data: projects
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.getProjectById = async (req, res) => {
	try {
		const { projectId } = req.params;
		const userId = req.user.id;

		const project = await Project.findById(projectId)
			.populate("owner", "fName lName email profileImg")
			.populate("members", "fName lName email profileImg")
			.populate("tasks");

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		const isMember = project.members.some(m => m._id.toString() === userId);
		const isOwner = project.owner._id.toString() === userId;

		if (!isMember && !isOwner) {
			return res.status(403).json({
				status: 403,
				msg: "You don't have access to this project",
				data: null
			});
		}

		res.status(200).json({
			status: 200,
			msg: "Project fetched successfully",
			data: project
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.updateProject = async (req, res) => {
	try {
		const { projectId } = req.params;
		const { title, description, techStack, status } = req.body;
		const userId = req.user.id;

		const project = await Project.findById(projectId);

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		if (project.owner.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "Only project owner can update",
				data: null
			});
		}

		if (title) project.title = title;
		if (description) project.description = description;
		if (techStack) project.techStack = techStack;
		if (status) project.status = status;
		project.updatedBy = userId;

		await project.save();

		const updatedProject = await project.populate([
			{ path: "owner", select: "fName lName email profileImg" },
			{ path: "members", select: "fName lName email profileImg" }
		]);

		res.status(200).json({
			status: 200,
			msg: "Project updated successfully",
			data: updatedProject
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.deleteProject = async (req, res) => {
	try {
		const { projectId } = req.params;
		const userId = req.user.id;

		const project = await Project.findById(projectId);

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		if (project.owner.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "Only project owner can delete",
				data: null
			});
		}

		project.deleted.status = true;
		project.deleted.at = Date.now();
		project.deleted.by = userId;

		await project.save();

		res.status(200).json({
			status: 200,
			msg: "Project deleted successfully",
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

exports.addMember = async (req, res) => {
	try {
		const { projectId } = req.params;
		const { userId } = req.body;
		const currentUserId = req.user.id;

		if (!userId) {
			return res.status(400).json({
				status: 400,
				msg: "User ID is required",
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

		if (project.owner.toString() !== currentUserId) {
			return res.status(403).json({
				status: 403,
				msg: "Only project owner can add members",
				data: null
			});
		}

		const user = await User.findById(userId);

		if (!user) {
			return res.status(404).json({
				status: 404,
				msg: "User not found",
				data: null
			});
		}

		if (project.members.includes(userId)) {
			return res.status(400).json({
				status: 400,
				msg: "User is already a member",
				data: null
			});
		}

		project.members.push(userId);
		await project.save();

		const notification = new Notification({
			user: userId,
			type: "project_invite",
			message: `You have been added to project "${project.title}"`,
			relatedId: projectId,
			relatedModel: "Project",
			createdBy: currentUserId
		});

		await notification.save();

		const updatedProject = await project.populate([
			{ path: "owner", select: "fName lName email profileImg" },
			{ path: "members", select: "fName lName email profileImg" }
		]);

		res.status(200).json({
			status: 200,
			msg: "Member added successfully",
			data: updatedProject
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};

exports.removeMember = async (req, res) => {
	try {
		const { projectId, memberId } = req.params;
		const userId = req.user.id;

		const project = await Project.findById(projectId);

		if (!project) {
			return res.status(404).json({
				status: 404,
				msg: "Project not found",
				data: null
			});
		}

		if (project.owner.toString() !== userId) {
			return res.status(403).json({
				status: 403,
				msg: "Only project owner can remove members",
				data: null
			});
		}

		project.members = project.members.filter(m => m.toString() !== memberId);
		await project.save();

		const updatedProject = await project.populate([
			{ path: "owner", select: "fName lName email profileImg" },
			{ path: "members", select: "fName lName email profileImg" }
		]);

		res.status(200).json({
			status: 200,
			msg: "Member removed successfully",
			data: updatedProject
		});
	} catch (error) {
		res.status(500).json({
			status: 500,
			msg: error.message,
			data: null
		});
	}
};
