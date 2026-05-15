const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const objectId = Schema.Types.ObjectId;

const ProjectSchema = new Schema({
	title: {
		type: String,
		required: true,
		default: ""
	},
	description: {
		type: String,
		default: ""
	},
	status: {
		type: String,
		enum: ["active", "completed", "archived"],
		default: "active"
	},
	techStack: [{
		type: String,
		default: ""
	}],
	owner: {
		type: objectId,
		ref: "User",
		required: true
	},
	members: [{
		type: objectId,
		ref: "User"
	}],
	tasks: [{
		type: objectId,
		ref: "Task"
	}],
	createdBy: {
		type: objectId,
		ref: "User"
	},
	updatedBy: {
		type: objectId,
		ref: "User"
	},
	deleted: {
		status: {
			type: Boolean,
			default: false
		},
		at: {
			type: Number,
			default: Date.now
		},
		by: {
			type: objectId,
			ref: "User"
		}
	}
}, {
	id: false,
	timestamps: true,
	versionKey: false,
	strictQuery: false,
	collection: "projects"
});

ProjectSchema.virtual("id").get(function() {
	return this._id.toHexString();
});

ProjectSchema.set("toJSON", {
	virtuals: true,
	transform: function (doc, ret) {
		delete ret._id;
	}
});

module.exports = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
