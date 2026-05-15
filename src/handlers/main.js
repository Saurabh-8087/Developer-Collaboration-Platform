// const serverless = require("serverless-http"); // add when to work on serverless
const express = require("express");
const app = express();
const router = express.Router();
const helmet = require("helmet");
const path = require("path");
const compression = require("compression");
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		origin: "*", // Adjust according to your security needs
		methods: ["GET", "POST"]
	}
});

//// expressWs(router);

app.use(compression({
	filter: (req, res) => {
		if (req.headers["x-no-compression"]) return false;
		return compression.filter(req, res);
	},
	level: 6
}));

// Define the static folder
app.use("/uploads", express.static(path.join(__dirname, "../../uploads")));

app.use(helmet());

require("dotenv").config({ path: `.env.${process.env.NODE_ENV}`}); // remove when to work on serverless
require("../config/rateLimit")(app); // Rate Limit 100 Requests in 15 min allowed

app.use(express.json({ limit: "10mb" })); // Get Raw data from post API
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Global error handler
app.use((err, req, res, next) => {
    
	if (err instanceof SyntaxError) {
		return res.status(400).json({
			status: 400,
			msg: "Invalid Data sent",
			data: null
		});
	}

	// Handle other types of errors
	res.status(err.status || 500).json({
		status: err.status || 500,
		msg: process.env.NODE_ENV === "prod" ? "Internal Server Error" : err.message,
		data: null
	});
});

require("../config/cors")(app); // Cors Added
// require("../app/middleware/auth/auth").verifyKeys(app); // Verify API Keys
require("../config/dbConnect"); // DB connection initialization
require("../routes")(app,router,io); // All routes 

const PORT = process.env.PORT || 3000;

server.listen(PORT,(err) => { // remove when to work on serverless
	if(process.env.NODE_ENV !="prod"){
		(!err) ? console.log(`server running on ${PORT}`) : console.log("Error while running the server!" + err);
	}
});

// module.exports.main = serverless(app); // add when to work on serverless