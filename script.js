let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Add Task */
function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const status = document.getElementById("status").value;

  if (!text) return;

  tasks.push({ text, status });
  document.getElementById("taskInput").value = "";
  save();
  render();
}

/* Delete */
function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}

/* Render */
function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let doneCount = 0;

  tasks.forEach((t, i) => {
    if (t.status === "done") doneCount++;

    list.innerHTML += `
      <div class="task ${t.status}">
        <span>${t.text} (${t.status})</span>
        <span class="delete" onclick="deleteTask(${i})">✖</span>
      </div>
    `;
  });

  const total = tasks.length;
  const progress = total ? Math.round((doneCount / total) * 100) : 0;

  document.getElementById("total").innerText = total;
  document.getElementById("done").innerText = doneCount;
  document.getElementById("progress").innerText = progress + "%";
  document.getElementById("bar").style.width = progress + "%";
}

render();
