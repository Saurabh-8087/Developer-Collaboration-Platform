const commentController = require("../app/controllers/commentController");
const commentValidation = require("../app/middleware/validation/commentValidate");

module.exports = function (router, auth) {
	router.post("/comment/add", auth.verifyToken, commentValidation.valAddComment, commentController.addComment);
	router.get("/comment/task/:taskId", auth.verifyToken, commentValidation.valGetTaskComments, commentController.getTaskComments);
	router.put("/comment/:commentId", auth.verifyToken, commentValidation.valUpdateComment, commentController.updateComment);
	router.delete("/comment/:commentId", auth.verifyToken, commentValidation.valDeleteComment, commentController.deleteComment);
};
