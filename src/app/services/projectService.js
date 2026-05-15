const Project = require("../models/projectModel");
const User = require("../models/userModel");

class ProjectService {
	async createProject(projectData, userId) {
		try {
			const project = new Project({
				...projectData,
				owner: userId,
				members: [userId],
				createdBy: userId
			});

			await project.save();
			return project;
		} catch (error) {
			throw new Error(`Error creating project: ${error.message}`);
		}
	}

	async getProjectsByUser(userId) {
		try {
			const projects = await Project.find({
				$or: [
					{ owner: userId },
					{ members: userId }
				],
				"deleted.status": false
			})
				.populate("owner", "fName lName email profileImg")
				.populate("members", "fName lName email profileImg")
				.sort({ createdAt: -1 });

			return projects;
		} catch (error) {
			throw new Error(`Error fetching projects: ${error.message}`);
		}
	}

	async getProjectById(projectId) {
		try {
			const project = await Project.findById(projectId)
				.populate("owner", "fName lName email profileImg")
				.populate("members", "fName lName email profileImg")
				.populate("tasks");

			return project;
		} catch (error) {
			throw new Error(`Error fetching project: ${error.message}`);
		}
	}

	async updateProject(projectId, updateData, userId) {
		try {
			const project = await Project.findByIdAndUpdate(
				projectId,
				{
					...updateData,
					updatedBy: userId
				},
				{ new: true }
			)
				.populate("owner", "fName lName email profileImg")
				.populate("members", "fName lName email profileImg");

			return project;
		} catch (error) {
			throw new Error(`Error updating project: ${error.message}`);
		}
	}

	async deleteProject(projectId, userId) {
		try {
			const project = await Project.findByIdAndUpdate(
				projectId,
				{
					"deleted.status": true,
					"deleted.at": Date.now(),
					"deleted.by": userId
				},
				{ new: true }
			);

			return project;
		} catch (error) {
			throw new Error(`Error deleting project: ${error.message}`);
		}
	}

	async addMemberToProject(projectId, memberId) {
		try {
			const project = await Project.findByIdAndUpdate(
				projectId,
				{ $addToSet: { members: memberId } },
				{ new: true }
			)
				.populate("owner", "fName lName email profileImg")
				.populate("members", "fName lName email profileImg");

			return project;
		} catch (error) {
			throw new Error(`Error adding member: ${error.message}`);
		}
	}

	async removeMemberFromProject(projectId, memberId) {
		try {
			const project = await Project.findByIdAndUpdate(
				projectId,
				{ $pull: { members: memberId } },
				{ new: true }
			)
				.populate("owner", "fName lName email profileImg")
				.populate("members", "fName lName email profileImg");

			return project;
		} catch (error) {
			throw new Error(`Error removing member: ${error.message}`);
		}
	}

	async isProjectMember(projectId, userId) {
		try {
			const project = await Project.findById(projectId);

			if (!project) {
				return false;
			}

			return project.members.includes(userId) || project.owner.toString() === userId;
		} catch (error) {
			throw new Error(`Error checking membership: ${error.message}`);
		}
	}

	async isProjectOwner(projectId, userId) {
		try {
			const project = await Project.findById(projectId);

			if (!project) {
				return false;
			}

			return project.owner.toString() === userId;
		} catch (error) {
			throw new Error(`Error checking ownership: ${error.message}`);
		}
	}
}

module.exports = new ProjectService();
