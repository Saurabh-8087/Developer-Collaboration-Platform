const exampleController = require("../app/controllers/exampleController");
const exampleValidation = require("../app/middleware/validation/exampleValidate");

module.exports = function (router,auth) {

	router.post("/example",auth.verifyToken,exampleValidation.valExampleAdd,exampleController.exampleAdd);
	router.get("/example",auth.verifyToken,exampleController.exampleList);
	router.put("/example",auth.verifyToken,exampleValidation.valExampleUpdate,exampleController.exampleUpdate);
	router.delete("/example",auth.verifyToken,exampleValidation.valExampleDel,exampleController.exampleDel);
	router.get("/example/detail",auth.verifyToken,exampleController.exampleDetail);
	
};