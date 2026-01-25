const addNote = document.querySelector(".add-btn");
const dialog = document.querySelector(".add-dialog");
const discardBtn = document.querySelector(".discard-btn");
const saveBtn = document.querySelector(".save-btn");
const dialogTitle = document.querySelector(".dialog-title");
const dialogBody = document.querySelector(".dialog-body");
const doc_noteParent = document.querySelector(".your-notes");

const searchBar = document.querySelector(".search-bar");

const noteData = JSON.parse(localStorage.getItem("NoteData")) || [];

const loadNote = () => {
  if (noteData.length > 0) {
    for (let i = 0; i < noteData.length; i++) {
      let newNote = document.createElement("div");
      let newTitle = document.createElement("h3");
      let newBody = document.createElement("p");
      let newDate = document.createElement("p");
      let editBtn = document.createElement("p");

      newNote.classList.add("note");
      newTitle.classList.add("note-title");
      newBody.classList.add("note-body");
      newDate.classList.add("note-date");
      editBtn.classList.add("note-edit");

      newTitle.innerText = noteData[i].Title;
      newBody.innerText = noteData[i].Body;
      newDate.innerText = noteData[i].Date;
      editBtn.innerText = "edit";

      doc_noteParent.append(newNote);
      newNote.setAttribute("id", noteData[i].ID);
      newNote.append(newDate);
      newNote.append(newTitle);
      newNote.append(newBody);
      newNote.append(editBtn);
    }
  }
};

addNote.addEventListener("click", () => {
  dialog.show();
});

discardBtn.addEventListener("click", () => {
  dialog.close();
  dialogTitle.value = "";
  dialogBody.value = "";
});

saveBtn.addEventListener("click", e => {
  dialog.close();

  let newNote = document.createElement("div");
  let newTitle = document.createElement("h3");
  let newBody = document.createElement("p");
  let newDate = document.createElement("p");
  let editBtn = document.createElement("p");

  newNote.classList.add("note");
  newTitle.classList.add("note-title");
  newBody.classList.add("note-body");
  newDate.classList.add("note-date");
  editBtn.classList.add("note-edit");

  newTitle.innerText = dialogTitle.value;
  newBody.innerText = dialogBody.value;
  newDate.innerText = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date());
  editBtn.innerText = "edit";

  doc_noteParent.append(newNote);
  newNote.append(newDate);
  newNote.append(newTitle);
  newNote.append(newBody);
  newNote.append(editBtn);

  const newId = Date.now();
  newNote.setAttribute("id", newId);

  noteData.push({
    ID: newId,
    Title: newTitle.innerText,
    Body: newBody.innerText,
    Date: newDate.innerText
  });

  localStorage.setItem("NoteData", JSON.stringify(noteData));

  dialogTitle.value = "";
  dialogBody.value = "";
});

doc_noteParent.addEventListener("dblclick", e => {
  if (e.target.closest(".note").classList.contains("note")) {
    let container = e.target.closest(".note");

    let deleteBtn = document.createElement("a");
    deleteBtn.classList.add("btn");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerText = "delete";

    container.append(deleteBtn);

    setTimeout(() => {
      deleteBtn.style.display = "none";
    }, 5000);
  }
});
doc_noteParent.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    let noteId = e.target.closest(".note").getAttribute("id");

    for (let i = 0; i < noteData.length; i++) {
      if (noteData[i].ID == noteId) {
        let index = noteData.indexOf(noteData[i]);
        noteData.splice(index, 1);
      }
    }

    localStorage.setItem("NoteData", JSON.stringify(noteData));
    e.target.closest(".note").remove();
  }
});

const searchNote = () => {
  const filterText = searchBar.value.toLowerCase();

  const element = Array.from(doc_noteParent.children);

  element.forEach(curElem => {
    const title = curElem.querySelector(".note-title").innerText.toLowerCase();
    const body = curElem.querySelector(".note-body").innerText.toLowerCase();

    if (title.includes(filterText) || body.includes(filterText)) {
      curElem.style.display = "";
    } else {
      curElem.style.display = "none";
    }
  });
};

const editNote = e => {
  if (!e.target.classList.contains("note-edit")) {
    return;
  }
  dialog.show();

  noteData.forEach(curElem => {
    let note = e.target.closest(".note");
    let title = note.querySelector(".note-title");
    let body = note.querySelector(".note-body");

    if (curElem.ID == note.id) {
      dialogTitle.value = title.innerText;
      dialogBody.value = body.innerText;
    }
    saveBtn.addEventListener("click", () => {
      note.remove();

      noteData.forEach(noteElem => {
        if (noteElem.ID == note.id) {
          let index = noteData.indexOf(noteElem);
          noteData.splice(index, 1);
          
          localStorage.setItem("NoteData",JSON.stringify(noteData))
        }
      });
    });
  });
};

doc_noteParent.addEventListener("click", editNote);

searchBar.addEventListener("input", searchNote);

window.addEventListener("load", loadNote);
