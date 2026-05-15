const taskController = require("../app/controllers/taskController");
const taskValidation = require("../app/middleware/validation/taskValidate");

module.exports = function (router, auth) {
	router.post("/task/create", auth.verifyToken, taskValidation.valCreateTask, taskController.createTask);
	router.get("/task/project/:projectId", auth.verifyToken, taskValidation.valGetProjectTasks, taskController.getProjectTasks);
	router.get("/task/:taskId", auth.verifyToken, taskValidation.valGetTask, taskController.getTaskById);
	router.put("/task/:taskId", auth.verifyToken, taskValidation.valUpdateTask, taskController.updateTask);
	router.patch("/task/:taskId/status", auth.verifyToken, taskValidation.valUpdateTaskStatus, taskController.updateTaskStatus);
	router.delete("/task/:taskId", auth.verifyToken, taskValidation.valGetTask, taskController.deleteTask);
};
