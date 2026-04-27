const forgotPasswordHandler =  async ()=>{
    try {
        const email = document.getElementById("email").value ;
        if(!email.trim()){
            alert("Kindly Fill The Field!");
            console.log("Kindly Fill The Field!");
            return 
        }   

        document.getElementById("loader").style.display = "flex" ;

        const sendingData =  {
            email
        }
        
        const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/forgetPassword" ,
            {
                method : "POST" ,
                headers : {
                    "Content-type" : "application/json"
                } ,
                body : JSON.stringify(sendingData)
            }
        )

        document.getElementById("loader").style.display = "none" ;

        console.log("response: " , response)
        console.log("response.status :" , response.status) ;
        console.log("response.ok: " , response.ok); 

        const dataFromServer = await response.json() ;
        console.log("dataFromServer: " , dataFromServer)

        if(dataFromServer.status && response.ok){
            console.log(dataFromServer.message)
            return alert(dataFromServer.message)
        }
        else{
            alert(dataFromServer.message)
        }

    }
    catch (error) {
        document.getElementById("loader").style.display = "none" ;
        alert(error.message)        
        console.log(error.message)
    }
}

window.forgotPasswordHandler = forgotPasswordHandler ;