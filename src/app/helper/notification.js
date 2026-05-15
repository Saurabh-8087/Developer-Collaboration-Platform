const admin = require("firebase-admin");
const accountService = require("../../config/firebase.json");
const {addNotification}  = require("../services/notificationService");
const {getUserByMultIds}  = require("../services/userService");

admin.initializeApp({
	credential: admin.credential.cert(accountService)
});

const options = {
	priority: "high",
	timeToLive: 60 * 60 * 24,
	content_available: true
};

const getMessage = async (data,req) => {
	let message = "You have new notification";

	if(data.method=="admin"){
		if(data.type=="manual"){
			message = req.body.message;
		}
	}
	else if(data.method=="raiseIssue"){
		if(data.type=="reply"){
			message = `${data.detail.name} your raise issue status updated as ${data.detail.status}`;
		}
	}
    
	return message;
};

const getToken = async (data) => {
	let userDetails = await getUserByMultIds(data.sendToArr,{fcmToken:1});
	let tokens = [];
	if(userDetails.status==200){
		for(let val of userDetails.data){
			if(val.fcmToken.trim()!="")
				tokens.push(val.fcmToken);
		}
	}
	return tokens;
};

exports.sendNotification = async (ntfctnData,req) => {
    
	const registrationTokens = await getToken(ntfctnData); 
	ntfctnData.title = `${process.env.PROJECT_NAME} Notification`;
	ntfctnData.message = await getMessage(ntfctnData,req);

	const payload = {
		data: {
			title: ntfctnData.title,
			message: ntfctnData.message, 
			method: ntfctnData.method,
			type: ntfctnData.type, 
			reference_id: ntfctnData.referenceId
		},
		notification: {
			title: ntfctnData.title,
			body: ntfctnData.message, 
			message: ntfctnData.message, 
			method: ntfctnData.method,
			type: ntfctnData.type, 
			reference_id: ntfctnData.referenceId,
			sound : "default", 
			badge: "1",
		}
	};
	await addNotification(ntfctnData);
	if(registrationTokens.length > 0){
		await admin.messaging().sendToDevice(registrationTokens, payload, options);
	}
	return true;
};