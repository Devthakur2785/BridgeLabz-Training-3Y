const API = "http://localhost:3003/tasks";

function loadTasks() {
  const f = $("#filter").val();
  let params = {};                                  // build query parameters from the dropdown
  if (f === "completed") params.completed = true;   // -> ?completed=true
  else if (f !== "all") params.priority = f;        // -> ?priority=High

  $.ajax({ url: API, method: "GET", data: params })
    .done(tasks => {
      const $ul = $("#list").empty();
      if (!tasks.length) { $ul.append("<li>No tasks found.</li>"); return; }
      tasks.forEach(t => {
        $ul.append(`<li class="${t.completed ? "done" : ""}" data-id="${t.id}">
          <input type="checkbox" ${t.completed ? "checked" : ""}>
          <span class="t">${t.title}</span><span class="badge">${t.priority}</span></li>`);
      });
    })
    .fail(() => $("#list").html("<li>Failed to load tasks.</li>"));
}

$("#filter").on("change", loadTasks);               // reload with new query params

// Delegated handler because checkboxes are created dynamically
$("#list").on("change", "input[type=checkbox]", function () {
  const $cb = $(this), $li = $cb.closest("li"), checked = $cb.is(":checked");
  $.ajax({
    url: API + "/" + $li.data("id"),
    method: "PATCH",                                // update only 'completed'
    contentType: "application/json",
    data: JSON.stringify({ completed: checked })
  }).done(() => {
    $li.toggleClass("done", checked);
    if ($("#filter").val() === "completed" && !checked) $li.remove();   // keep filtered view correct
  }).fail(() => { $cb.prop("checked", !checked); alert("Update failed."); });
});

loadTasks();
