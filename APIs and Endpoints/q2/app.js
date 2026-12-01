const API = "http://localhost:3002/employees";
const rows = document.getElementById("rows");
const errorBox = document.getElementById("error");

function showError(msg) {
  errorBox.textContent = msg; errorBox.style.display = "block";
  setTimeout(() => errorBox.style.display = "none", 3000);
}

function paintRow(tr, emp) {                       // update one row's UI from an employee object
  tr.querySelector(".st").textContent = emp.status;
  tr.querySelector(".st").className = "st " + emp.status;
  tr.querySelector("button").textContent = emp.status === "active" ? "Set Inactive" : "Set Active";
}

function render(employees) {
  rows.innerHTML = "";
  employees.forEach(emp => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${emp.name}</td><td class="st"></td><td><button>Toggle</button></td>`;
    paintRow(tr, emp);
    tr.querySelector("button").addEventListener("click", () => toggle(tr, emp));
    rows.appendChild(tr);
  });
}

// GET all employees with XMLHttpRequest
function load() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API);
  xhr.onload = () => xhr.status === 200 ? render(JSON.parse(xhr.responseText)) : showError("Could not load employees.");
  xhr.onerror = () => showError("Network error while loading employees.");
  xhr.send();
}

// PATCH only the status field; update UI immediately, revert on failure
function toggle(tr, emp) {
  const oldStatus = emp.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";
  emp.status = newStatus; paintRow(tr, emp);       // optimistic UI update

  const revert = () => { emp.status = oldStatus; paintRow(tr, emp); showError("Update failed for " + emp.name + ". Reverted."); };

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", API + "/" + emp.id);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = () => { if (xhr.status < 200 || xhr.status >= 300) revert(); };
  xhr.onerror = revert;
  xhr.send(JSON.stringify({ status: newStatus }));
}

load();
