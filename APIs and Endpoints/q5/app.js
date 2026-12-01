const API = "http://localhost:3005/timetable";
const out = document.getElementById("output");

document.getElementById("day").addEventListener("change", async function () {
  if (!this.value) { out.innerHTML = ""; return; }
  out.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(`${API}?day=${encodeURIComponent(this.value)}`);   // /timetable?day=Monday
    if (!res.ok) throw new Error("Bad response");
    const classes = await res.json();
    if (classes.length === 0) { out.innerHTML = "<p>No classes today.</p>"; return; }
    out.innerHTML = classes.map(c => `
      <article class="slot"><h3>${c.subject}</h3>
      <p>Faculty: ${c.faculty}<br>Time: ${c.time}</p></article>`).join("");
  } catch (e) {
    out.innerHTML = "<p>Could not load timetable.</p>";
  }
});
