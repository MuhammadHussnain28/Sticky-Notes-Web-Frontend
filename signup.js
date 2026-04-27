const signupHandler = async ()=>{
    try {
        const name = document.getElementById("name").value
        const age = document.getElementById("age").value
        const email = document.getElementById("email").value
        const password = document.getElementById("password").value

        if(!name.trim()  || !email.trim()  || !age.trim()  || !password.trim() ){
            return alert("Kindly Fill All The Fields!") ;
        }

        document.getElementById("loader").style.display = "flex" ;

        const sendingData = {
            name,
            age,
            email,
            password
        }

        console.log("sendingData: " , sendingData)

        const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/auth/signup" , {
            method : "POST" ,
            headers : {
               "Content-type" : "application/json"
            } ,
            body : JSON.stringify(sendingData)
        })

        document.getElementById("loader").style.display = "none" ;


        console.log("response.status :" , response.status) ;
        console.log("response.ok: " , response.ok);     
        const dataFromServer = await response.json();
        console.log("dataFromServer: " , dataFromServer)

        if(!response.ok){
            throw new Error(dataFromServer.message || "Something went wrong ❌")
        }

        if(response.ok && dataFromServer.status){
            alert("🎉 Account Created Successfully! 🎉 \nOTP Send! , Check Your Email....")
            window.location.href = "./otp.html" ;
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



window.signupHandler = signupHandler;