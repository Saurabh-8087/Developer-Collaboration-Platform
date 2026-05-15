const helperCommon = require("../helper/common");
const exampleService = require("../services/exampleService");
const userService = require("../services/userService");

/**
* Function that Example Data
* @param add the Example data
* @return
*/

exports.exampleAdd = async (req,res) => {
	try {
		let result = await userService.createUser(req,"WH");
		if(result.status==201){
			req.body.userId = result.data._id.toString();
			req.body.roleTypeId = req.userRoleTypeId;
			req.body.createdBy = req.userId;
			const addData = req.body;
			result = await exampleService.addExample(addData);
		}
		res.status(result.status).json(result);
	} catch (err) {
		res.status(400).json({status:400,msg:"Error",data:err.toString()});
	}
};

/**
* Function that list of Example.
* @param Get the list of Example.
* @return
*/

exports.exampleList = async (req,res) => {
	const skip = helperCommon.getPagignationSkip(req.query);
	const limit = helperCommon.getPagignationLimit(req.query);
	let cond = {"roleTypeId":req.userRoleTypeId,"deleted.status": { "$ne": true }};
	cond = await helperCommon.getSearchCond(cond,req.query,["name"]);
	const result = await exampleService.getExample(cond,{},skip,limit);
	res.status(result.status).json(result);
};

/**
* Function that list of Example.
* @param Get the list of Example.
* @return
*/

exports.exampleDetail = async (req,res) => {
	let cond = {"userId":req.userId};
	const result = await exampleService.getExampleDetail(cond);
	res.status(result.status).json(result);
};


/**
* Function that delete of Example.
* @param delete of Example.
* @return
*/

exports.exampleDel = async (req,res) =>{
	const result = await exampleService.delExample(req.query.exampleId,req.userId);	
	res.status(result.status).json(result);
};


/**
* Function that update Example.
* @param update Example.
* @return
*/

exports.exampleUpdate = async (req,res) =>{
	try {
		let updateData = req.body;
		updateData.id = req.body.exampleId;
		updateData.updatedBy = req.userId;
		delete updateData.mail;
		const result = await exampleService.updtExample(updateData);
		res.status(result.status).json(result);
	} catch (err) {
		res.status(400).json({status:400,msg:"Error",data:err.toString()});
	}
};