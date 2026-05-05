console.log("JS is running");

// load saved tasks OR start empty
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({ text: input.value, done: false });

  input.value = "";

  saveTasks();
  render();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let orderedTasks = [
    ...tasks.filter(t => !t.done),
    ...tasks.filter(t => t.done)
  ];

  orderedTasks.forEach((task) => {

    let li = document.createElement("li");

    // LEFT SIDE (checkbox + text)
    let leftDiv = document.createElement("div");
    leftDiv.style.display = "flex";
    leftDiv.style.alignItems = "center";
    leftDiv.style.gap = "10px";

    // checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.onchange = function () {
      let realIndex = tasks.indexOf(task);
      tasks[realIndex].done = !tasks[realIndex].done;
       saveTasks();
      render();
    };

    // text
    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.done) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    // DELETE button (right side)
    let delBtn = document.createElement("button");
    delBtn.innerHTML = "❌";
    delBtn.classList.add("delete-btn");

    delBtn.onclick = function () {
      let realIndex = tasks.indexOf(task);
      tasks.splice(realIndex, 1);
      saveTasks();
      render();
    };

    // MAIN LI layout
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    li.appendChild(leftDiv);
    li.appendChild(delBtn);

    list.appendChild(li);
  });
}

// show tasks when page loads
render();

document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});