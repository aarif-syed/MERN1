let taskList = [];

window.onload = function () {
  if (localStorage.getItem("tasks")) {
    taskList = JSON.parse(localStorage.getItem("tasks"));
    renderTasks();
  }
};

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  taskList.push(task);
  localStorage.setItem("tasks", JSON.stringify(taskList));
  input.value = "";
  renderTasks();
}

function renderTasks() {
  const taskListEl = document.getElementById("taskList");
  taskListEl.innerHTML = "";

  taskList.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = task.text;
    span.onclick = () => toggleComplete(task.id);

    const actions = document.createElement("div");
    actions.className = "actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.onclick = () => deleteTask(task.id);

    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskListEl.appendChild(li);
  });
}

function toggleComplete(id) {
  taskList = taskList.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(taskList));
  renderTasks();
}

function deleteTask(id) {
  taskList = taskList.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(taskList));
  renderTasks();
}
