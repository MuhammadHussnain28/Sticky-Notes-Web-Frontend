const loginHandler = async ()=>{
    try {
        const email = document.getElementById("email").value
        const password = document.getElementById("password").value

        if(!email.trim()  || !password.trim() ){
            return alert("Kindly Fill All The Fields!") ;
        }

        document.getElementById("loader").style.display = "flex" ;
        
        const sendingData = {
            email,
            password
        }

        console.log("sendingData: " , sendingData)
        
        const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/login" , {
            method : "POST" ,
            headers : {
               "Content-type" : "application/json"
            } ,
            body : JSON.stringify(sendingData)
        })
        
        document.getElementById("loader").style.display = "none" ;
        
        console.log("response.status :" , response.status) ;
        console.log("response.ok: " , response.ok);   // depend on status
        
        const dataFromServer = await response.json();
        console.log("dataFromServer: " , dataFromServer)
        console.log(dataFromServer.message)

        if(!response.ok){
            throw new Error(dataFromServer.message || "Something Went Wrong ❌")
        }


        const token = dataFromServer.token ;
        console.log("token: " , token)
        const userDetail = {
            name : dataFromServer.data.name ,
            email : dataFromServer.data.email
        }
        console.log("userDetail: " , userDetail)

        if(response.ok && dataFromServer.status){
            localStorage.setItem("token" , token)
            localStorage.setItem("user" , JSON.stringify(userDetail))
            // alert("🎉 User Successfully Login! 🎉 \nRedirecting To Dashboard.....")
            window.location.href = "./stickyNotes.html" ;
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


window.loginHandler = loginHandler;
