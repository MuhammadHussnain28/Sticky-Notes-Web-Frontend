(function(){
    const token = localStorage.getItem("token") ;
    if(!token){
        // token not found , not allowed to get the access of private pages!
        console.log("Redirecting to Login Page.....")
        window.location.href = "./index.html"
    }
})();