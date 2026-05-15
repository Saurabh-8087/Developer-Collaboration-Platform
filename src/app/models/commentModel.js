const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const objectId = Schema.Types.ObjectId;

const CommentSchema = new Schema({
	task: {
		type: objectId,
		ref: "Task",
		required: true
	},
	user: {
		type: objectId,
		ref: "User",
		required: true
	},
	message: {
		type: String,
		required: true,
		default: ""
	},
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
	collection: "comments"
});

CommentSchema.virtual("id").get(function() {
	return this._id.toHexString();
});

CommentSchema.set("toJSON", {
	virtuals: true,
	transform: function (doc, ret) {
		delete ret._id;
	}
});

module.exports = mongoose.models.Comment || mongoose.model("Comment", CommentSchema);
