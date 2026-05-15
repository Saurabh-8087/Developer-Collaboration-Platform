const mongoose = require("mongoose");
const dbUrl = process.env.DB_URL;
const dbName = process.env.DB_NAME;
const dbUsername = process.env.DB_USERNAME;
const dbPassword = process.env.DB_PASSWORD;
let dbAuthSource= process.env.DB_AUTH_SOURCE || "";
const MONGODB_CONNECTION_STRING = new URL(dbUrl);

if(typeof(dbUsername)!="undefined")
	MONGODB_CONNECTION_STRING.username = dbUsername;

if(typeof(dbPassword)!="undefined")
	MONGODB_CONNECTION_STRING.password = encodeURIComponent(dbPassword);

if(typeof(dbAuthSource)!="undefined" && dbAuthSource!="")
	MONGODB_CONNECTION_STRING.search = "authSource="+dbAuthSource;

MONGODB_CONNECTION_STRING.pathname = dbName;
if(mongoose.connection.readyState==0)
	mongoose.connect(MONGODB_CONNECTION_STRING.toString()).then(() => {
		console.log("MongoDB connected");
	}
	).catch((err) => {
		console.log("MongoDB connection error: ", err);
	});