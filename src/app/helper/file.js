const AWS = require("aws-sdk");
const path = require("path");
const multer = require("multer");
const fs = require("fs");
const util = require("util");

const allowedFileTypes = ["image/jpeg", "image/png", "application/pdf"];

function fileFilter(req, file, cb) { // eslint-disable-line
	if (!allowedFileTypes.includes(file.mimetype)) {
		return cb(new Error("Invalid file type. Only JPEG, PNG, and PDF files are allowed."), false);
	}
	cb(null, true);
}

const upload = multer({
	// fileFilter,
	// limits: { fileSize: parseInt(1024 * 1024 * parseFloat(process.env.MAX_FILE_SIZE)) },
}).any();

const uploadMiddleware = util.promisify(upload);

const uploadDir = process.env.UPLOAD_DIR || "uploads";

function getFileType(mimeType){
	const [type, subtype] = mimeType.split("/"); // eslint-disable-line
	let fileType;

	if (type === "image") {
		fileType = "image";
	} else if (type === "video") {
		fileType = "video";
	} else if (type === "audio") {
		fileType = "audio";
	} else {
		fileType = "document";
	}
	return fileType;
}

const fileUploadLocal = async (filename,fileBuffer,req) => { // eslint-disable-line
	try{
		fs.writeFileSync(filename, fileBuffer);
		return {status:200,msg:"success",data:{"filePath":filename}};
	}
	catch(err){
		return {status:400,msg:err.message,data:null};
	}
};

const  fileUploadS3 = async (filename,fileBuffer,req) => {
	try{
		const s3 = new AWS.S3();
		const BUCKET_NAME = process.env.S3_BUCKET;
		const params = {
			Bucket: BUCKET_NAME,
			Key: filename,
			Body: fileBuffer,
			ACL: "public-read"
		};  
		req.apiGateway.context.callbackWaitsForEmptyEventLoop = false;
		await s3.upload(params).promise();
		return {status:200,msg:"success",data:{"filePath":`${process.env.CLOUD_FRONT_URL}/${filename}`}};
	} catch(err) {
		return {status:400,msg:err.message,data:null};
	}		
};

exports.fileUpload = async (req,model="user",type=(process.env.STORAGE || "local")) => {
	try{
		await uploadMiddleware(req, null);
		if(req.files[0]){
			let file = req.files[0];
			model=req.body?.model || model;
			let fileType = getFileType(file.mimetype);
			let filePath = `${uploadDir}/${fileType}s/${model}`;
			if (!fs.existsSync("./"+filePath) && process.env.STORAGE=="local") {
				fs.mkdirSync("./"+filePath, { recursive: true });
			}
			let filename = file.originalname;
			let extn = path.extname(filename);
			filename = filePath+"/"+Date.now()+extn;
			let fileBuffer = file.buffer;

			switch(type){
			case "s3":
				return await fileUploadS3(filename,fileBuffer,req);
				break; // eslint-disable-line
			default:
				return await fileUploadLocal(filename,fileBuffer,req);
			}
		}
		else
			throw new Error("file require");
	}
	catch(err){
		return {status:400,msg:err.message,data:null};
	}
};

exports.generatePresignedUrl = async (type="images",extn="png",model="temp") => {
	try{
		
		const s3 = new AWS.S3();
		const BUCKET_NAME = process.env.S3_BUCKET;
		
		var filename = `${type}/${model}/`+Date.now()+"."+extn;
		const url = await s3.getSignedUrlPromise("putObject", {
			Bucket: BUCKET_NAME,
			Key: filename,
			Expires: 60 * 5
		});

		return {status:200,msg:"success",data:{"file_url":`${process.env.CLOUD_FRONT_URL}/${filename}`,"upload_url":url}};
	} catch(err) {
		return {status:400,msg:err.toString(),data:null};
	}
};

exports.removeObject = async (files=[]) => {
	try{
		if(files.length > 0){
			const s3 = new AWS.S3();
			const BUCKET_NAME = process.env.S3_BUCKET;
			
			var deleteParam = {
				Bucket: BUCKET_NAME,
				Delete: {
					Objects: files //[{Key: 'a.txt'},{Key: 'b.txt'}]
				}
			};    
			await s3.deleteObjects(deleteParam).promise();

			let filesList = [];
			for(let x of files){
				filesList.push("/"+x.Key);
			}
			var reference = (new Date()).getTime().toString(); 
			var cloudfront = new AWS.CloudFront();
			var params = {
				DistributionId: process.env.CLOUD_FRONT_ID, /* required */
				InvalidationBatch: { /* required */
					CallerReference: reference, /* required */
					Paths: { /* required */
						Quantity: files.length, /* required */
						Items: filesList
					}
				}
			};
			await cloudfront.createInvalidation(params).promise();
		}
		return {status:200,msg:"success",data:null};

	} catch(err) {
		return {status:400,msg:err.toString(),data:null};
	}
};