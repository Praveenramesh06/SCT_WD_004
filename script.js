let taskList = document.getElementById("taskList");

function addTask() {
  let taskText = document.getElementById("taskInput").value;
  let taskDate = document.getElementById("dateInput").value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  let taskContent = document.createElement("span");
  taskContent.innerText = taskText;

  let dateContent = document.createElement("small");
  dateContent.innerText = taskDate ? `📅 ${formatDateTime(taskDate)}`:"";

  let actions = document.createElement("div");
  actions.className = "task-actions";

  let completeBtn = document.createElement("button");
  completeBtn.innerText = "Complete";
  completeBtn.onclick = function () {
    taskContent.classList.toggle("completed");
  };

  let editBtn = document.createElement("button");
editBtn.innerText = "Edit";

editBtn.onclick = function () {
  if (editBtn.innerText === "Edit") {
    taskContent.contentEditable = true;
    taskContent.focus();
    editBtn.innerText = "Save";
  } else {
    taskContent.contentEditable = false;
    editBtn.innerText = "Edit";
  }
};


  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function () {
    li.remove();
  };

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskContent);
  li.appendChild(dateContent);
  li.appendChild(actions);

  taskList.appendChild(li);

  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
}
function formatDateTime(dateTime) {
  if (!dateTime) return "";

  const date = new Date(dateTime);

  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  };

  return date.toLocaleString("en-IN", options);
}
