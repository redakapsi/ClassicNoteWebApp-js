const noteinput = document.getElementById("noteInput");
const addbtn = document.getElementById("addNoteBtn");
const notelist = document.getElementById("noteList");
const upbtn = document.getElementById("upbtn");
addEventListener("scroll",()=>{
    if (window.scrollY > 200) {
        upbtn.style.display = "block";
    }
    else{
        upbtn.style.display="none";
    }
});
upbtn.addEventListener("click",()=>{
    scrollTo({
        top:0,
        behavior:"smooth"
    })
})
addEventListener("load",()=>{
    noteinput.focus();
})
// Add new note
addbtn.addEventListener("click", () => {
    const notetxt = noteinput.value;
    if (notetxt === "") {
        alert("please write something!");
        return;
    }

    addNoteToList(notetxt);   
    saveNotes();             
    noteinput.value = "";   
});

// Load saved notes on page load
window.addEventListener("load", () => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    savedNotes.forEach(noteText => {
        addNoteToList(noteText);
    });
});

// Function to add note to the list
function addNoteToList(noteText) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = noteText;

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "❌";

    deletebtn.addEventListener("click", () => {
        li.remove();
        saveNotes(); // update storage
    });
const editbtn = document.createElement("button");
    editbtn.textContent ="✏️";
    editbtn.addEventListener("click",()=>{
        const newtext =prompt("Edit your notes:",span.textContent);
        if(newtext!==null&&newtext.trim()!=="")
        {
            span.textContent=newtext;
            saveNotes();
        }
    });
    li.appendChild(span);
    li.appendChild(deletebtn);
    li.appendChild(editbtn);
    notelist.appendChild(li);
}

// Function to save all notes into localStorage
function saveNotes() {
    const notes = [];
    notelist.querySelectorAll("span").forEach(span => {
        notes.push(span.textContent);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}
