exports.emailData = async (data,password="") => {
	const userName = `${data.fName || ""} ${data.lName || ""}`.trim();
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    .socialIcon img{width: 2%;margin: 8px}
    .sectBody {padding: 0 20px;}
    a{color: #2b11ae !important;}
  </style>
  </head>
<body style="background-color: #9370DB;color:white;">
<center><p class="text-center"><img src=""  ></p> 
<h2 class="text-center">Nice to have you on board!!!</h2>
<h1 class="text-center"><strong>Welcome to ${process.env.PROJECT_NAME}</strong></h1></center>
<br>
<hr style="width: 98%; position: relative; margin: 0 auto">
<br>
<div class="sectBody">
  <p>Dear ${userName},</p>
  <p>Welcome to ${process.env.PROJECT_NAME}!</p>
  <p>Thank you for creating account with ${process.env.PROJECT_NAME}. Your account details are as follows:</p>
  <p>Email Address : ${data.email}</p>
  <p>Password : ${password}</p>
  <p>Best Regards,</p>
  <p>Team ${process.env.PROJECT_NAME}</p>
  <p>To sign in your account, please visit <a data-fr-linked="true" href="${process.env.LOGIN_URL}"></a> or <a href="${process.env.LOGIN_URL}">click here</a></p>
  <p>If you have any question regarding to your account, we&rsquo;ll be only too happy help you.</p>
</div>
<br>
  <hr style="width: 98%; position: relative; margin: 0 auto">
  <br>
</body>
</html>`;
};

exports.emailSubject = async () => {
	return `Welcome to ${process.env.PROJECT_NAME}`;    
};
