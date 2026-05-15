const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const objectId = Schema.Types.ObjectId;

const NotificationSchema = new Schema({
	user: {
		type: objectId,
		ref: "User",
		required: true
	},
	type: {
		type: String,
		enum: [
			"task_assigned",
			"comment_added",
			"project_invite",
			"status_updated",
			"member_added",
			"task_created"
		],
		required: true
	},
	message: {
		type: String,
		required: true,
		default: ""
	},
	relatedId: {
		type: objectId
	},
	relatedModel: {
		type: String,
		enum: ["Task", "Project", "Comment"]
	},
	isRead: {
		type: Boolean,
		default: false
	},
	createdBy: {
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
	collection: "notifications"
});

NotificationSchema.virtual("id").get(function() {
	return this._id.toHexString();
});

NotificationSchema.set("toJSON", {
	virtuals: true,
	transform: function (doc, ret) {
		delete ret._id;
	}
});

module.exports = mongoose.models.Notification || mongoose.model("Notification", NotificationSchema);
