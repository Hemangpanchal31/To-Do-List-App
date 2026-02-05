const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(task => {
  addTask(task.text, false);
});

// Add task 

addBtn.addEventListener("click",() => {
  const taskText = taskInput.value.trim();

  if(taskText === ""){
     alert("Please enter a task");
     return;
  }
   
  addTask(taskText , true);
  taskInput.value = "";
});

// Function to add Task

function addTask(task , save = true) {

   if (save) {
    tasks.push({ text: task });
    saveTasks();
  }

     const li = document.createElement("li");

     const checkbox = document.createElement("input");
     checkbox.type = "checkbox";

     const span = document.createElement("span");
     span.innerText = task;

     const editBtn = document.createElement("button");
     editBtn.innerText = "Edit";

     editBtn.classList.add("edit-save");

     const delBtn = document.createElement("button");
     delBtn.innerText = "X";

   // checkbox complete

   checkbox.addEventListener("change",() => {
      span.classList.toggle("completed");
   });

   //editTask
   editBtn.addEventListener("click" , () => {
      editTask( li , span);
   });

   //deleteTask

   delBtn.addEventListener("click" , () => {
      li.remove();

      tasks = tasks.filter(t => t.text !== span.innerText);
       saveTasks();
   });

   li.appendChild(checkbox);
   li.appendChild(span);
   li.appendChild(editBtn);
   li.appendChild(delBtn);

   taskList.appendChild(li);
}

function editTask(li , span) {
   const input = document.createElement("input");
   input.type = "text";
   input.value =span.innerText;
   input.classList.add("edit-input");

   const saveBtn = document.createElement("button");
   saveBtn.innerText = "save";
   saveBtn.classList.add("edit-save");

   li.replaceChild(input , span);
   li.replaceChild(saveBtn , li.children[2]);

   saveBtn.addEventListener("click" , () => {
      const oldText = span.innerText;
      span.innerText =  input.value.trim() || span.innerText;

       const taskObj = tasks.find(t => t.text === oldText);
       if (taskObj) taskObj.text = span.innerText;
       saveTasks();

      li.replaceChild(span,input);
      li.replaceChild(createEditButton(li,span) , saveBtn);
   });
}

function createEditButton(li, span) {
  const btn = document.createElement("button");
  btn.innerText = "Edit";
  btn.classList.add("edit-save");
  btn.addEventListener("click", () => editTask(li, span));
  return btn;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

