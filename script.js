const addNote = document.querySelector(".add-btn");
const dialog = document.querySelector(".add-dialog");
const discardBtn = document.querySelector(".discard-btn");
const saveBtn = document.querySelector(".save-btn");
const dialogTitle = document.querySelector(".dialog-title");
const dialogBody = document.querySelector(".dialog-body");
const doc_noteParent = document.querySelector(".your-notes");

const noteTitle = JSON.parse(localStorage.getItem("NoteTitle")) || [];
const noteBody = JSON.parse(localStorage.getItem("NoteBody")) || [];
const noteDate = JSON.parse(localStorage.getItem("NoteDate")) || [];

const loadNote = () => {
  if (!noteTitle == [] || !noteBody == []) {
    for (let i = 0; i < noteTitle.length; i++) {
      let newNote = document.createElement("div");
      let newTitle = document.createElement("h3");
      let newBody = document.createElement("p");
      let newDate = document.createElement("p");

      newNote.classList.add("note");
      newTitle.classList.add("note-title");
      newBody.classList.add("note-body");
      newDate.classList.add("note-date");

      newTitle.innerText = noteTitle[i];
      newBody.innerText = noteBody[i];
      newDate.innerText = noteDate[i];

      doc_noteParent.append(newNote);
      newNote.append(newDate);
      newNote.append(newTitle);
      newNote.append(newBody);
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

saveBtn.addEventListener("click", () => {
  dialog.close();

  let newNote = document.createElement("div");
  let newTitle = document.createElement("h3");
  let newBody = document.createElement("p");
  let newDate = document.createElement("p");

  newNote.classList.add("note");
  newTitle.classList.add("note-title");
  newBody.classList.add("note-body");
  newDate.classList.add("note-date");

  newTitle.innerText = dialogTitle.value;
  newBody.innerText = dialogBody.value;
  newDate.innerText = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date());

  doc_noteParent.append(newNote);
  newNote.append(newDate);
  newNote.append(newTitle);
  newNote.append(newBody);

  noteTitle.push(dialogTitle.value);
  noteBody.push(dialogBody.value);
  noteDate.push(newDate.innerText);

  localStorage.setItem("NoteTitle", JSON.stringify(noteTitle));
  localStorage.setItem("NoteBody", JSON.stringify(noteBody));
  localStorage.setItem("NoteDate", JSON.stringify(noteDate));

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
    e.target.closest(".note").remove();

    let note = e.target.closest(".note");
    let title = note.querySelector(".note-title");
    let body = note.querySelector(".note-body");
    let date = note.querySelector(".note-date");

    if (noteTitle.includes(title.innerText)) {
      let index = noteTitle.indexOf(title.innerText);
      noteTitle.splice(index, 1);
    }

    if (noteBody.includes(body.innerText)) {
      let index = noteBody.indexOf(body.innerText);
      noteBody.splice(index, 1);
    }
    if (noteDate.includes(date.innerText)) {
      let index = noteDate.indexOf(date.innerText);
      noteDate.splice(index, 1);
    }

    localStorage.setItem("NoteTitle", JSON.stringify(noteTitle));
    localStorage.setItem("NoteBody", JSON.stringify(noteBody));
    localStorage.setItem("NoteDate", JSON.stringify(noteDate));
  }
});

window.addEventListener("load", loadNote);
