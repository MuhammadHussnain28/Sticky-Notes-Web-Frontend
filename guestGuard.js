(function(){
    const token = localStorage.getItem("token") ;
    if(token){
        // token found , not allowed to get back on authentication pages!
        console.log("Redirecting to Main Page.....")
        window.location.href = "./stickyNotes.html"
    }
})();