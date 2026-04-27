const themeBtn = document.getElementById("themeToggle");
const body = document.body;
const profileCard = document.querySelector('.profile-card');
const updateBtn = document.querySelector('.update-btn');
const userName = document.querySelector(".user-name");
const userEmail = document.querySelector(".user-email");
const userAvatarTag = document.querySelector(".avatar");
const nameInProfile = document.getElementById("nameInProfile");
const ageInProfile = document.getElementById("ageInProfile");
const emailInProfile = document.getElementById("emailInProfile");
const noOfNotes = document.getElementById("noOfNotes");
const profileImagePreview = document.getElementById("profileImagePreview");



const loggedInUser = JSON.parse(localStorage.getItem("user"));
console.log("loggedInUser: " , loggedInUser)

if (loggedInUser) {
  if (userName) {
    userName.innerText = loggedInUser.name;
  }
  if (userEmail) {
    userEmail.innerText = loggedInUser.email;
  }
}
else {
  console.log("No user logged in!");
}


// Check Local Storage for saved preference
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  profileCard.classList.add("dark-mode")
  updateBtn.classList.add("dark-mode")

  userAvatarTag.src =`https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`;
  userAvatarTag.style.border = "2px solid white";

  profileImagePreview.src = `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`
  profileImagePreview.style.border = "2px solid white";
}

else {
  userAvatarTag.src =`https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
  userAvatarTag.style.border = "2px solid #d7aefb";

  profileImagePreview.src =`https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
  profileImagePreview.style.border = "2px solid black";
}




// themeBtn.addEventListener("click", () => {
//   body.classList.toggle("dark-mode");
//   profileCard.classList.toggle("dark-mode");
//   updateBtn.classList.toggle("dark-mode");

//   // Save preference
//   if (body.classList.contains("dark-mode")) {
//     localStorage.setItem("theme", "dark");
//     userAvatarTag.src =`https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`;
//     userAvatarTag.style.border = "2px solid white";

//     profileImagePreview.src = `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`
//     profileImagePreview.style.border = "2px solid white";
//   } 

//   else {
//     localStorage.setItem("theme", "light");
//     userAvatarTag.src = `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
//     userAvatarTag.style.border = "2px solid #d7aefb";

//     profileImagePreview.src =`https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
//     profileImagePreview.style.border = "2px solid black";
//   }
// });



themeBtn.addEventListener("click", () => {
  // 1. Toggle Classes
  body.classList.toggle("dark-mode");
  profileCard.classList.toggle("dark-mode");
  updateBtn.classList.toggle("dark-mode");

  const isDarkMode = body.classList.contains("dark-mode");

  // 2. Save Preference
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");

  // --- 3. SMART IMAGE UPDATE ---
  
  // A. Navbar Avatar Logic
  // Check: Is it currently a UI Avatar? If yes, update the background color.

  if (userAvatarTag.src.includes("ui-avatars.com")) {
      userAvatarTag.src = `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=${isDarkMode ? '000000' : 'ffffff'}&color=${isDarkMode ? 'ffffff' : '000000'}`;
  }
  // Always update the border
  userAvatarTag.style.border = isDarkMode ? "2px solid white" : "2px solid #d7aefb";


  // B. Profile Preview Logic
  // Check: Is it currently a UI Avatar?

  if (profileImagePreview.src.includes("ui-avatars.com")) {
      profileImagePreview.src = `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=${isDarkMode ? '000000' : 'ffffff'}&color=${isDarkMode ? 'ffffff' : '000000'}`;
  }
  // Always update the border
  profileImagePreview.style.border = isDarkMode ? "2px solid white" : "2px solid black";
});



const profileCardData = async ()=>{
  try {
    const response =  await fetch("https://sticky-notes-web-backend.vercel.app/api/profile/getProfile" , 
      {
        method : "GET" ,
        headers : {
          "content-type" : "application/json" ,
          "Authorization" : `Bearer ${localStorage.getItem("token")}`
        }
      });
    
    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);
    const usefulServerSideData = dataFromServer.dataForFrontEnd ;
    console.log("usefulServerSideData: " , usefulServerSideData)
    console.log("usefulServerSideData.profilePicture: " , usefulServerSideData.profilePicture)


    if(response.ok){
      nameInProfile.value = usefulServerSideData.fullname;
      ageInProfile.value = usefulServerSideData.age;
      emailInProfile.value = usefulServerSideData.email;
      noOfNotes.value = `${usefulServerSideData.notesCount}  Sticky Notes`;
      if(usefulServerSideData.profilePicture){
        profileImagePreview.src = usefulServerSideData.profilePicture
      }

      console.log("Profile Data Injected!")
    }
    else{
      // console.log("Something went wrong!")
      throw new Error("Request failed");
    }
    
  }
  catch (error) {
    console.log("Error: ", error.message);
    alert("Error: ", error.message);
  }
}

window.addEventListener("load" , profileCardData)



// 2. Profile Dropdown Logic
function toggleDropdown() {
  const dropdown = document.getElementById("profileDropdown");
  dropdown.classList.toggle("show");
}

// Close dropdown if clicked outside
window.onclick = function (event) {
  if (!event.target.matches(".avatar")) {
    // console.log("Clicked Element: " , event.target )
    const dropdown = document.getElementById("profileDropdown");
    if (dropdown.classList.contains("show")) {
      dropdown.classList.remove("show");
    }
  }
};



// --- PROFILE IMAGE PREVIEW ---
window.previewProfileImage = function(event) {
    const file = event.target.files[0];
    console.log("file: ", file)
    if(file){

      // A browser tool that read the files from user computer
      const reader = new FileReader();
      reader.onload = function(e){
        console.log("Base64 URL :" , e.target.result)
        document.getElementById('profileImagePreview').src = e.target.result;
      }

      // It reads every single byte of the selected file and encodes it into a long string of text characters using a format called Base64 , when it is done , then the above fn will execute! , Basically , it is reading our file
      reader.readAsDataURL(file);
  }
}

window.updateProfileData = async function() {
  try {
    const btn = document.querySelector('.update-btn');
    const originalText = btn.innerText;

    if(!nameInProfile.value || !ageInProfile.value){
        alert("Name and Age cannot be empty!");
        return;
    }

    btn.innerText = "Saving...";
    btn.style.opacity = "0.7";
    btn.disabled = true; 

    const imageUploadInput = document.getElementById("imageUploadInput");
    const file = imageUploadInput.files[0]; // This might be undefined (and that's OK!)
    console.log("file: " , file)

    const imageForm = new FormData();
    
    // 3. LOGIC: Only attach the file if the user actually picked one
    if (file) {
        imageForm.append("image", file);
    }
    
    // Always attach the text data
    imageForm.append("updatedName", nameInProfile.value);
    imageForm.append("updatedAge", ageInProfile.value);

    // 4. Send Request
    const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/profile/updateProfile", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        // REMEMBER: No Content-Type for FormData!
      },
      body: imageForm
    });

    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("Server Response:", dataFromServer);

    if (response.ok) {
      // 5. Update the UI with fresh data from Server
      nameInProfile.value = dataFromServer.updatedName;
      ageInProfile.value = dataFromServer.updatedAge;
      
      // ✨ MAGIC: If the picture was updated, change it instantly!
      if (dataFromServer.profilePic) {
          document.getElementById('profileImagePreview').src = dataFromServer.profilePic;
          
          // Clear the file input so they can upload again if they want
          imageUploadInput.value = ""; 
      }

      setTimeout(() => {
        btn.innerText = "Updated Successfully!";

        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.opacity = "1";
          btn.disabled = false;
        }, 2000);
      }, 500);

    }

    else {
      throw new Error(dataFromServer.message || "Update Failed"); // control transfer to catch block , code below this line will always be ignored.....
    }

  }
  catch (error) {
    console.error("Error:", error.message);
    alert(error.message);

    setTimeout(() => {
      btn.innerText = "Upload Failed!";

      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.opacity = "1";
        btn.disabled = false;

      }, 2000);
    }, 1000);
  }

};


  



const logoutOverlay = document.getElementById('logoutModalOverlay');

window.openLogoutModal = function() {
    // Close the dropdown first so it looks cleaner
    const dropdown = document.getElementById("profileDropdown");
    if(dropdown) dropdown.classList.remove("show");

    logoutOverlay.classList.add('open');
}

window.closeLogoutModal = function() {
    logoutOverlay.classList.remove('open');
}

window.confirmLogout = function() {
    // Visual Feedback
    const btn = document.querySelector('.btn-confirm-logout');
    btn.innerText = "Logging out...";
    
    setTimeout(() => {
        // Redirect to Login Page (Assuming you will build login.html later)
        // For now, we can just reload or go to a placeholder
        alert("Session Ended. Redirecting to Login...");
        window.location.href = "index.html"; 
    }, 1000);
}

// 4. CLICK OUTSIDE TO CLOSE
logoutOverlay.addEventListener('click', (e) => {
    if (e.target === logoutOverlay) {
        closeLogoutModal();
    }
});






window.toggleDropdown = toggleDropdown ;