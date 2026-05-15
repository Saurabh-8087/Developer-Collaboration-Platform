const val = require("./validator");
const exampleService = require("../../services/exampleService");

let conditions = {
	exampleId: {
		...val.groupExistTrimNotEmpty("Example id"),
		custom: {
			options: async (value, { req, location, path }) => { // eslint-disable-line
				const result = await exampleService.getExampleByIdCount({_id:value,roleTypeId:req.userRoleTypeId});
				if(result.status > 200 || result.data == null)
					throw new Error("Example does not exists");
			}
		}
	},
	contactNo: {
		...val.groupExistTrimNotEmpty("Contact no"),
		...val.commonNumber()
	},
	mail: {
		...val.groupExistTrimNotEmpty("Mail"),
		...val.commonMail(),
		...val.commonUniqueMail()
	},
	managerDetailsContactNo: {
		...val.groupExistTrimNotEmpty("Manager contact no"),
		...val.commonNumber("manager contact no")
	},
	managerDetailsMail: {
		...val.groupExistTrimNotEmpty("Manager mail"),
		...val.commonMail("manager mail")
	},
	assistantDetailsContactNo: {
		...val.optional,
		...val.commonNumber("assistant contact no")
	},
	assistantDetailsMail: {
		...val.optional,
		...val.commonMail("assistant mail")
	},
	quantity: {
		...val.groupExistTrimNotEmpty("Quantity"),
		isInt:{
			options: { min:0 },
			errorMessage: "Please enter valid number for quantity"
		}
	}
};

/**
* This Function that Verify the valid Example For create.
*/

exports.valExampleAdd = (req, res, next, update=false) => {
	const schema = {
		name: val.groupExistTrimNotEmpty("Name"),
		companyName: val.groupExistTrimNotEmpty("Company name"),
	    contactNo: conditions.contactNo,
	    mail: conditions.mail,
	    address: val.groupExistTrimNotEmpty("Address"),
	    "managerDetails.name": val.groupExistTrimNotEmpty("Manager name"),
		"managerDetails.contactNo": conditions.managerDetailsContactNo,
		"managerDetails.mail": conditions.managerDetailsMail,
	    "assistantDetails.name": val.groupExistTrimNotEmpty("Assistant name"),
		"assistantDetails.contactNo": conditions.assistantDetailsContactNo,
		"assistantDetails.mail": conditions.assistantDetailsMail
	};
	if(update){
		schema.exampleId = conditions.exampleId;
		delete schema.mail;
	}

	val.validateSchema(req, res, next,schema);
};

/**
* This Function that Verify the valid Example delete.
*/

exports.valExampleDel = (req, res, next) => {
	const schema = {
		exampleId:conditions.exampleId
	};
	val.validateSchema(req, res, next,schema);
};

/**
* This Function that Verify the valid Example for update.
*/
exports.valExampleUpdate = (req, res, next) => {
	exports.valExampleAdd(req, res, next, true);
};