const resendOTP = document.getElementById("resendOTP") ;

resendOTP.style.pointerEvents = "none" ;
resendOTP.style.opacity = "0.5" ;

console.log("Resend OTP Is Unclickable For 30 seconds!")

setTimeout(()=>{
    resendOTP.style.pointerEvents = "auto" ;
    resendOTP.style.opacity = "1" ;
    console.log("Resend OTP is now enabled!")
}, 30000)


const verifyOTPHandler = async ()=>{
    try {

        const email = document.getElementById("email").value 
        const otp = document.getElementById("otp").value 

        if(!email.trim()  || !otp.trim()){
            return alert("Kindly Fill All The Fields!") ;
        }

        document.getElementById("loader").style.display = "flex" ;


        const sendingData = {
            email ,
            otp
        }

        console.log("sendingData: " , sendingData)

        const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/verifyOTP" , {
            method : "POST" ,
            headers : {
                "Content-type" : "application/json"
            },
            body : JSON.stringify(sendingData)
        })


        document.getElementById("loader").style.display = "none" ;

        const dataFromServer = await response.json() ;
        console.log("dataFromServer: " , dataFromServer) ;

        if(response.ok && dataFromServer.status){
            console.log(dataFromServer.message)
            alert(`${dataFromServer.message} \nRedirecting To Login Page!`)
            window.location.href = "./index.html"
        }
        else{
            console.log(dataFromServer.message)
            alert(dataFromServer.message)
        }

    }

    catch (error) {
        document.getElementById("loader").style.display = "none" ;
        alert(error.message)        
        console.log(error.message) 
    }
}


const resendOTPHandler = ()=>{
    window.location.href = "./resetOTP.html"
}

window.resendOTPHandler = resendOTPHandler ;
window.verifyOTPHandler = verifyOTPHandler ;