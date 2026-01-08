const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const table = document.getElementById("todoTable");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("deleteAll");

addBtn.addEventListener("click", addTodo);
filter.addEventListener("change", filterTodo);
deleteAll.addEventListener("click", () => {
  table.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
});

function addTodo() {
  if (taskInput.value === "" || dateInput.value === "") {
    alert("Please fill all fields");
    return;
  }

  if (table.querySelector(".empty")) {
    table.innerHTML = "";
  }

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${taskInput.value}</td>
    <td>${dateInput.value}</td>
    <td><span class="status uncompleted">Uncompleted</span></td>
    <td><span class="action-btn">Delete</span></td>
  `;

  row.addEventListener("click", e => {
    if (e.target.classList.contains("status")) {
      e.target.classList.toggle("completed");
      e.target.classList.toggle("uncompleted");
      e.target.textContent =
        e.target.classList.contains("completed") ? "Completed" : "Uncompleted";
    }

    if (e.target.classList.contains("action-btn")) {
      row.remove();
      if (table.children.length === 0) {
        table.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
      }
    }
  });

  table.appendChild(row);
  taskInput.value = "";
  dateInput.value = "";
}

function filterTodo() {
  const rows = table.querySelectorAll("tr");

  rows.forEach(row => {
    const status = row.querySelector(".status");
    if (!status) return;

    if (filter.value === "all") row.style.display = "";
    else if (filter.value === "completed")
      row.style.display = status.classList.contains("completed") ? "" : "none";
    else
      row.style.display = status.classList.contains("uncompleted") ? "" : "none";
  });
}
