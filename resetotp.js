const resetOtpHandler = async () => {
  try {
    const email = document.getElementById("email").value;

    if (!email.trim()) {
      return alert("Kindly Fill Required Field!");
    }

    document.getElementById("loader").style.display = "flex" ;

    const sendingData = {
      email
    };

    console.log("sendingData: ", sendingData);

    const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/resetOTP" , {
        method : "POST" ,
        headers : {
            "Content-type" : "application/json"
        } ,
        body : JSON.stringify(sendingData)
    })


    document.getElementById("loader").style.display = "none" ;

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);

    if (response.ok && dataFromServer.status) {
      console.log(dataFromServer.message);
      alert(`${dataFromServer.message} \nRedirecting To OTP Verification Page!`);
      window.location.href = "./otp.html";
    }
    else {
      console.log(dataFromServer.message);
      alert(dataFromServer.message);
    }

  }
  catch (error) {
    document.getElementById("loader").style.display = "none" ;
    alert(error.message);
    console.log(error.message);
  }
};


window.resetOtpHandler = resetOtpHandler;
