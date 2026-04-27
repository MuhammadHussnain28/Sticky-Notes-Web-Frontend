// This variable will hold the specific card we are editing
let currentNoteCard = null;

const themeBtn = document.getElementById("themeToggle");
const body = document.body;
const userAvatarTag = document.getElementById("userAvatarTag");
const noteForm = document.getElementById("noteInputForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteFooter = document.getElementById("noteFooter");
const closeNoteBtn = document.getElementById("closeNoteBtn");
const addNoteBtn = document.getElementById("addNoteBtn");
const colorPicker = document.getElementById("colorPicker");
const Notes_Pappa = document.getElementById("Notes_Pappa");
const editModal = document.getElementById("editModal");
const editTitleInput = document.getElementById("editTitleInput");
const editContentInput = document.getElementById("editContentInput");
const editModalOverlay = document.getElementById("editModalOverlay");
const editModalBox = document.getElementById("editModalBox");
const editTitle = document.getElementById("editTitle");
const editContent = document.getElementById("editContent");
const editColorInput = document.getElementById("editColorInput");
const deleteModalOverlay = document.getElementById("deleteModalOverlay");
const delModalBox = document.getElementById("delModalBox");
const searchBar = document.getElementById("searchBar");
const userName = document.querySelector(".user-name");
const userEmail = document.querySelector(".user-email");
const avatar = document.querySelector("#userAvatarTag");

const loggedInUser = JSON.parse(localStorage.getItem("user"));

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
  userAvatarTag.src =
    `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`;
  userAvatarTag.style.border = "2px solid white";
} else {
  userAvatarTag.src =
    `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
  userAvatarTag.style.border = "2px solid #d7aefb";
}

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Save preference
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    userAvatarTag.src =
      `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=000000&color=ffffff`;
    userAvatarTag.style.border = "2px solid white";
  } else {
    localStorage.setItem("theme", "light");
    userAvatarTag.src =
      `https://ui-avatars.com/api/?name=${loggedInUser.name}&background=ffffff&color=000000`;
    userAvatarTag.style.border = "2px solid #d7aefb";
  }
});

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

// 3. Logout Logic (Placeholder)
function logoutHandler() {
  alert("Logging out...");
}

function showNoteForm() {
  noteTitle.style.display = "block";
  noteFooter.style.display = "flex";
  noteContent.rows = 3;
}

function hideNoteForm() {
  noteTitle.style.display = "none";
  noteFooter.style.display = "none";
  noteContent.rows = 1;
  noteContent.style.height = "auto";
}

noteContent.addEventListener("click", showNoteForm);

closeNoteBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hideNoteForm();
});

document.addEventListener("click", (event) => {
  const isClickInside = noteForm.contains(event.target);

  if (!isClickInside) {
    hideNoteForm();
  }
});

noteContent.addEventListener("input", function () {
  // Reset height to calculate correctly if text is deleted
  this.style.height = "auto";
  // Set height to the scrollHeight (the height of the content)
  this.style.height = this.scrollHeight + "px";
});

const creatingNote = async () => {
  try {
    const title = noteTitle.value;
    console.log("title: ", title);
    const content = noteContent.value;
    console.log("content: ", content);
    const color = colorPicker.value;
    console.log("color: ", color);

    if (!title.trim() || !content.trim()) {
      console.log("Title , Content , Must Be Filled!");
      return alert("Title , Content , Must Be Filled!");
    }

    // Backend Linking Here

    const sendingData = {
      title,
      content,
      color,
    };

    console.log("sendingData: ", sendingData);
    const token = localStorage.getItem("token");
    console.log("token: ", token);

    const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/note/createNote", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(sendingData),
    });

    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);

    const completeCreatedNoteData = dataFromServer.data;
    console.log("completeCreatedNoteData: ", completeCreatedNoteData);

    const noteID = completeCreatedNoteData._id;
    console.log("noteID: ", noteID);

    if (dataFromServer.status && response.ok) {
      console.log("Sticky Note Created 📝");
      // alert("Sticky Note Created 📝")
    } else {
      console.log(dataFromServer.message);
      return alert(dataFromServer.message);
    }

    Notes_Pappa.innerHTML += `<div class="note-card" id = ${noteID} style="background-color: ${color};" data-color="${color}">

            <div class="note-body">
                <h3 class="note-title">${title}</h3>
                <p class="note-text">${content}</p>
            </div>

            <div class="note-actions">
            
                <button class="note-btn" title="Edit" onclick="openEditModal(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
            
                <button class="note-btn" title="Pin" onclick="pinningNote(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="12" y1="17" x2="12" y2="22"></line>
                        <path
                            d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z">
                        </path>
                    </svg>
                </button>
            
                <button class="note-btn delete-btn" title="Delete" onclick="openDeleteModal(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
            
            <div class="stickyNote-footer">
                <p> Last edit : <span>____</span></p>
            </div>

        </div> `;

    noteTitle.value = "";
    noteContent.value = "";
    // Reset height of textarea
    noteContent.style.height = "auto";
    // Close the form (optional, but looks nice)
    hideNoteForm();
  } catch (error) {
    console.log("Error: ", error.message);
    alert("Error: ", error.message);
  }
};

addNoteBtn.addEventListener("click", creatingNote);

const fetchingNotes = async () => {
  try {
    const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/note/getNotes", {
      method: "GET",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);

    const stickyNotes = dataFromServer.notes;
    stickyNotes.forEach((eachNote, index) => {
      console.log(`Sticky Note : ${index}`);
      Notes_Pappa.innerHTML += `<div class="note-card" id = ${
        eachNote._id
      } style="background-color: ${eachNote.color};" data-color="${
        eachNote.color
      }">

            <div class="note-body">
                <h3 class="note-title">${eachNote.title}</h3>
                <p class="note-text">${eachNote.content}</p>
            </div>

            <div class="note-actions">
            
                <button class="note-btn" title="Edit" onclick="openEditModal(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
            
                <button class="note-btn ${
                  eachNote.isPinned ? "active" : ""
                }" title="Pin" onclick="pinningNote(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="12" y1="17" x2="12" y2="22"></line>
                        <path
                            d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z">
                        </path>
                    </svg>
                </button>
            
                <button class="note-btn delete-btn" title="Delete" onclick="openDeleteModal(this)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
            
            <div class="stickyNote-footer">
                <p> Last edit : <span>${eachNote.readableDate}</span></p>
            </div>

        </div> `;
    });

    console.log("Sticky Notes Fetched!");
  } catch (error) {
    console.log("Error: ", error.message);
    alert("Error: ", error.message);
  }
};

window.addEventListener("load", fetchingNotes);

function openEditModal(editButton) {
  // 1. Find the specific card belonging to this button
  currentNoteCard = editButton.closest(".note-card");

  // 2. Fetch the CURRENT data from the HTML
  const currentTitle = currentNoteCard.querySelector(".note-title").innerText;
  const currentContent = currentNoteCard.querySelector(".note-text").innerText;

  // 3. Get the HEX color from our special attribute (Using style.backgroundColor gives RGB which breaks inputs)
  const currentColor = currentNoteCard.getAttribute("data-color");

  // 4. Fill the Modal
  editTitle.value = currentTitle;
  editContent.value = currentContent;
  editColorInput.value = currentColor;
  editModalBox.style.backgroundColor = currentColor; // Update modal preview

  // 5. Show Modal
  editModalOverlay.classList.add("open");
}

function closeEditModal() {
  editModalOverlay.classList.remove("open");
}
editColorInput.addEventListener("input", function () {
  editModalBox.style.backgroundColor = this.value;
});

editModalOverlay.addEventListener("click", (e) => {
  if (e.target === editModalOverlay) {
    closeEditModal();
  }
});

async function updateNote() {
  try {
    console.log("updateNote() fn Running...............");
    console.log("currentNoteCard: ", currentNoteCard);
    const lastEditTag = currentNoteCard.querySelector(
      ".stickyNote-footer span"
    );
    console.log("lastEditTag: ", lastEditTag);

    const updatedTitle = editTitle.value;
    const updatedContent = editContent.value;
    const updatedColor = editColorInput.value;
    const stickyNoteID = currentNoteCard.id;

    // 5. Update Edit Modal Preview (optional but good UX)
    editModalBox.style.backgroundColor = updatedColor;

    const sendingData = {
      updatedTitle,
      updatedContent,
      updatedColor,
      stickyNoteID,
    };

    const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/note/updateNote", {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(sendingData),
    });

    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);
    console.log("Message From Server: ", dataFromServer.message);

    const updatedTime = new Date(
      dataFromServer.updatingTime
    ).toLocaleTimeString();
    console.log("updatedTime: ", updatedTime);

    if (response.ok) {
      currentNoteCard.querySelector(".note-title").innerText = updatedTitle;
      currentNoteCard.querySelector(".note-text").innerText = updatedContent;
      currentNoteCard.style.backgroundColor = updatedColor;
      // 4. CRITICAL: Update the data-color attribute so it works next time too!
      currentNoteCard.setAttribute("data-color", updatedColor);
      lastEditTag.innerText = updatedTime;
      closeEditModal();
    } else {
      console.log("Server error: Changes not saved.");
      return alert("Server error: Changes not saved.");
    }
  } catch (error) {
    console.log(`ERROR: ${error.message}`);
    alert(`ERROR: ${error.message}`);
  }
}

function openDeleteModal(deleteBtn) {
  currentNoteCard = deleteBtn.closest(".note-card");
  console.log(currentNoteCard);
  deleteModalOverlay.classList.add("open");
}

async function deleteNote() {
  console.log(currentNoteCard);
  if (currentNoteCard) {
    const stickyNoteID = currentNoteCard.id;
    console.log("stickyNoteID: ", stickyNoteID);

    const response = await fetch(
      `https://sticky-notes-web-backend.vercel.app/api/note/deleteNote/${stickyNoteID}`,
      {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    console.log("response.status: ", response.status);
    console.log("response.ok: ", response.ok);

    const dataFromServer = await response.json();
    console.log("dataFromServer: ", dataFromServer);
    console.log("Message From Server: ", dataFromServer.message);

    if (response.ok) {
      currentNoteCard.remove();
      closeDeleteModal();
      currentNoteCard = null;
    }
  } else {
    console.log("Current Note (Sticky Note) Not Found!");
  }
}

deleteModalOverlay.addEventListener("click", (e) => {
  if (e.target == deleteModalOverlay) {
    closeDeleteModal();
  }
});

function closeDeleteModal() {
  deleteModalOverlay.classList.remove("open");
}

async function pinningNote(pinBtn) {
  try {
    console.log("pinningNote() fn Running.....");
    currentNoteCard = pinBtn.closest(".note-card");
    console.log("currentNoteCard: ", currentNoteCard);
    const stickyNoteID = currentNoteCard.id;
    console.log();
    if (currentNoteCard) {
      pinBtn.classList.toggle("active");
      const isPinnedRightNow = pinBtn.classList.contains("active");

      const response = await fetch("https://sticky-notes-web-backend.vercel.app/api/note/pinNote", {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ stickyNoteID, isPinnedRightNow }),
      });

      console.log("response.status: ", response.status);
      console.log("response.ok: ", response.ok);

      const dataFromServer = await response.json();
      console.log("dataFromServer: ", dataFromServer);

      console.log(dataFromServer.message);

      if (isPinnedRightNow) {
        Notes_Pappa.prepend(currentNoteCard);
      } else {
        Notes_Pappa.append(currentNoteCard);
      }
    }
  } catch (error) {
    console.log(error.message);
    alert(error.message);
  }
}

searchBar.addEventListener("input", (e) => {
  const filteringWord = e.target.value.toLowerCase().trim();
  console.log("filteringWord: ", filteringWord);
  const allStickyNotes = document.querySelectorAll(".note-card");

  if (!filteringWord) {
    allStickyNotes.forEach((note) => {
      note.style.display = "";
    });
    return;
  }

  allStickyNotes.forEach((stickyNote, index) => {
    const titleOfCurrentStickyNote = stickyNote
      .querySelector(".note-title")
      .textContent.toLowerCase();
    const contentOfCurrentStickyNote = stickyNote
      .querySelector(".note-text")
      .textContent.toLowerCase();

    if (
      titleOfCurrentStickyNote.includes(filteringWord) ||
      contentOfCurrentStickyNote.includes(filteringWord)
    ) {
      console.log(true);
      stickyNote.style.display = "";
    } else {
      console.log(false);
      stickyNote.style.display = "none";
    }
  });
});

const logoutOverlay = document.getElementById("logoutModalOverlay");

window.openLogoutModal = function () {
  // Close the dropdown first so it looks cleaner
  const dropdown = document.getElementById("profileDropdown");
  if (dropdown) dropdown.classList.remove("show");

  logoutOverlay.classList.add("open");
};

window.closeLogoutModal = function () {
  logoutOverlay.classList.remove("open");
};

window.confirmLogout = function () {
  // Visual Feedback
  const btn = document.querySelector(".btn-confirm-logout");
  btn.innerText = "Logging out...";

  setTimeout(() => {
    // Redirect to Login Page (Assuming you will build login.html later)
    // For now, we can just reload or go to a placeholder
    alert("Session Ended. Redirecting to Login...");
    localStorage.clear()
    window.location.href = "index.html";
  }, 1000);
};

// 4. CLICK OUTSIDE TO CLOSE
logoutOverlay.addEventListener("click", (e) => {
  if (e.target === logoutOverlay) {
    closeLogoutModal();
  }
});

window.pinningNote = pinningNote;
window.closeDeleteModal = closeDeleteModal;
window.deleteNote = deleteNote;
window.openDeleteModal = openDeleteModal;
window.updateNote = updateNote;
window.openEditModal = openEditModal;
window.closeEditModal = closeEditModal;
window.toggleDropdown = toggleDropdown;
