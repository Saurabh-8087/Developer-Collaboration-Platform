const projectController = require("../app/controllers/projectController");
const projectValidation = require("../app/middleware/validation/projectValidate");

module.exports = function (router, auth) {
	router.post("/project/create", auth.verifyToken, projectValidation.valCreateProject, projectController.createProject);
	router.get("/project/list", auth.verifyToken, projectValidation.valGetProjectList, projectController.getAllProjects);
	router.get("/project/:projectId", auth.verifyToken, projectValidation.valGetProject, projectController.getProjectById);
	router.put("/project/:projectId", auth.verifyToken, projectValidation.valUpdateProject, projectController.updateProject);
	router.delete("/project/:projectId", auth.verifyToken, projectValidation.valGetProject, projectController.deleteProject);
	router.post("/project/:projectId/members", auth.verifyToken, projectValidation.valAddMember, projectController.addMember);
	router.delete("/project/:projectId/members/:memberId", auth.verifyToken, projectValidation.valRemoveMember, projectController.removeMember);
};
