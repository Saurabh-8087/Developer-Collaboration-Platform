exports.emailDataForgot = async (plainPassword,userName) => {

	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
  <style>
    .socialIcon img{width: 2%;margin: 8px}
    .sectBody {padding: 0 20px;text-align: center;}
    .sectBody p{text-align: left;}
    a{color: #2b11ae !important;}
    @media screen and (max-width:768px){
      .socialIcon img {
          width: 8%;
          margin: 8px;
      }
    }
  </style>
</head>
<body style="background-color: #DB7089D1;color:white;text-align: center;">
<center><p class="text-center"><img src=""></p></center> 
<br>
<hr style="width: 98%; position: relative; margin: 0 auto">
<br>
<div class="sectBody">
  <img src="" style="width: 6%;">
  <h1>FORGOT YOUR PASSWORD</h1>
  <p>Hi ${userName},</p>
  <p>Looks like you forgot your password. Don't worry, it happens to all of us, we forget things.</p>
  <p>Please find below OTP, To reset your password.</p>
  <p>OTP : ${plainPassword}</p>
  <p>Best Regards,</p>
  <p>Team ${process.env.PROJECT_NAME}</p>
</div>
<br>
  <hr style="width: 98%; position: relative; margin: 0 auto">
  <br>
</body>
</html>`;
};

exports.emailSubjectForgot = async () => {
	return `${process.env.PROJECT_NAME} Forgot Password`;
};
