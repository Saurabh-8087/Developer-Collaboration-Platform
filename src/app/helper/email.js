const nodemailer = require("nodemailer");

var transporter = nodemailer.createTransport({
	host: process.env.MAIL_HOST,
	port: process.env.MAIL_PORT, // SMTP PORT
	secure: false,//process.env.MAIL_SECURE, // true for 465, false for other ports
	auth: {
		user: process.env.MAIL_USER,
		pass: process.env.MAIL_PASS
	},
    tls: {
        ciphers: "SSLv3", // Ensure proper TLS version
    }
});

exports.sendSimpleEmail = async (toId,emailData,emailSubject) => {
    
	let mailOptions = {
		from: {
	        name: process.env.MAIL_FROM_NAME,
	        address: process.env.MAIL_FROM,
	    },
		to: toId,
		subject: emailSubject,
		// text: 'test',
		html: emailData
	};

	var emailProm = new Promise(function(resolve, reject){
		transporter.sendMail(mailOptions, (error, info) => {
			if (error) {
				reject(error);
			}
			else{
				resolve(info);
			}
		});
	})
	.then(function(result){ // eslint-disable-line
		// Success so do something with result
		console.log("Success:", result)
		})
	.catch(function(err){ // eslint-disable-line
		// Handle error
		console.log("Error: ", err);
		});

	return emailProm;
};