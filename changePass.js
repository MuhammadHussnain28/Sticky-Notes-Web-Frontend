const updatePasswordHandler = async ()=>{
    try {
        const newPassword = document.getElementById("newPassword").value
        const confirmPassword = document.getElementById("confirmPassword").value

        if(!newPassword || !confirmPassword){
            console.log("Kindly Fill The Required Fields")
            return alert("Kindly Fill The Required Fields")
        }

        if (newPassword != confirmPassword) {
            console.log("Password Mismatch 🚫 , Make Sure To Enter Same Password In Both Fields") ;
            return alert("Password Mismatch 🚫 , Make Sure To Enter Same Password In Both Fields");
        }

        const token = new URLSearchParams(window.location.search).get("q") ;
        console.log("token: " , token)

        if(!token){
            console.log("Reset link is invalid or expired.")
            return alert ("Reset link is invalid or expired.")
        }

        document.getElementById("loader").style.display = "flex" ;

        const sendingData = {
            newPassword,
            confirmPassword
        }

        const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/updatePassword" , 
            {
                method : "POST" ,
                headers : {
                    "Content-type" : "application/json" ,
                    Authorization : `Bearer ${token}`
                },
                body : JSON.stringify(sendingData)
            }
        )

        document.getElementById("loader").style.display = "none" ;

        console.log("response: " , response)
        console.log("response.status :" , response.status) ;
        console.log("response.ok: " , response.ok);

        const dataFromServer = await response.json();
        console.log("dataFromServer: " , dataFromServer)

        if(dataFromServer.status == response.ok){
            console.log(dataFromServer.message)
            alert(dataFromServer.message)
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