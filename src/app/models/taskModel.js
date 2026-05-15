const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const objectId = Schema.Types.ObjectId;

const TaskSchema = new Schema({
	title: {
		type: String,
		required: true,
		default: ""
	},
	description: {
		type: String,
		default: ""
	},
	project: {
		type: objectId,
		ref: "Project",
		required: true
	},
	assignedTo: {
		type: objectId,
		ref: "User"
	},
	createdBy: {
		type: objectId,
		ref: "User",
		required: true
	},
	priority: {
		type: String,
		enum: ["low", "medium", "high"],
		default: "medium"
	},
	status: {
		type: String,
		enum: ["todo", "in-progress", "done"],
		default: "todo"
	},
	dueDate: {
		type: Date
	},
	labels: [{
		type: String,
		default: ""
	}],
	comments: [{
		type: objectId,
		ref: "Comment"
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
	collection: "tasks"
});

TaskSchema.virtual("id").get(function() {
	return this._id.toHexString();
});

TaskSchema.set("toJSON", {
	virtuals: true,
	transform: function (doc, ret) {
		delete ret._id;
	}
});

module.exports = mongoose.models.Task || mongoose.model("Task", TaskSchema);
