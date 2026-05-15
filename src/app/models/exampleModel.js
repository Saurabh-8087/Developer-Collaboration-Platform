const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ExampleSchema = new Schema({
	userId	 	: {type:String,default: ""},
	name	 	: {type:String,default: ""},
	roleTypeId  : {type:String,default: ""}, // Distributor/TC ID
	companyName: {type:String,default: ""},
	contactNo	: {type:String,default: ""},
	mail 		: {type:String,default: ""},
	address 	: {type:String,default: ""},
	lat 		: {type:String,default: ""},
	lon 		: {type:String,default: ""},
	managerDetails : {
		name:{type:String,default: ""},
		contactNo:{type:String,default: ""},
		mail:{type:String,default: ""},
	},
	assistantDetails : {
		name:{type:String,default: ""},
		contactNo:{type:String,default: ""},
		mail:{type:String,default: ""},
	},
	createdBy 	: {type:String,default: ""},
	updatedBy 	: {type:String,default: ""},
	deleted	: {
		status:{type:Boolean,default: false},	
		at:{type: Number, default: Date.now},	
		by:{type:String,default: ""}	
	}
},{id:false, timestamps: true, versionKey:false, strictQuery:false, collection:"example"});

ExampleSchema.virtual("id").get(function() {
	return this._id.toHexString();
});

ExampleSchema.set("toJSON", {
	virtuals: true,
	transform: function (doc, ret) {   delete ret._id;  }
});

module.exports =  mongoose.models.Example || mongoose.model("Example", ExampleSchema);