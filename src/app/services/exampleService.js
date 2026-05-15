const model = require("../models/exampleModel");
const dbService = require("./dbService");
const title = "Example";

/**
* Function that Add Example.
* @return This model function that Add Example.
*/

exports.addExample = async (data) => {
	return await dbService.addModel({model,title,data});
};

/**
* Function that get Example
* @return This model function that get Example list.
*/

exports.getExample = async (cond={},proj={}) => {
	return await dbService.getModel({model,oneResult:false,cond,proj});
};

/**
* Function that get Example Detail
* @return This model function that get Example Detail.
*/

exports.getExampleDetail = async (cond={}) => {
	const proj = {createdBy:0,updatedBy:0,updatedAt:0,deleted:0};
	const params = {model,oneResult:true,cond,proj};
	return await dbService.getModel(params);
};

exports.delExample = async (srcId,userId) => {
	return await dbService.delModel({model,title,srcId,userId});
};

/**
* Function that Get Example count.
* @return This model function that get Example with the Count number.
*/

exports.getExampleByIdCount = async (cond) => {
	return await dbService.getCountModel({model,cond});
};

/**
* Function that update Example.
* @return This model function that update Example by ID.
*/

exports.updtExample = async (data) => {
	return await dbService.updateModel({model,title,data});
};

/**
* Function that Get Example details.
* @return This model function that get Example details.
*/

exports.getExampleById = async (cond,proj={}) => {
	return await dbService.getModel({model,oneResult:true,cond,proj});
};