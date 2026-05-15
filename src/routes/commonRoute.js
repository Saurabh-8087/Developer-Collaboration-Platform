const fileHelper = require("../app/helper/file");
const commonValidation = require("../app/middleware/validation/commonValidate");

module.exports = function (router,auth) {
	router.post("/common/file/upload",auth.verifyToken,async (req, res) => {
		let result =  await fileHelper.fileUpload(req);
		res.status(result.status).json(result);
	});
	router.get("/common/file/getPresignedUrl",auth.verifyToken,commonValidation.valFileUpload,async (req, res) => {
		const {type,extn,model} = req.query;
		let result =  await fileHelper.generatePresignedUrl(type,extn,model);
		res.status(result.status).json(result);
	});
};