const API = "http://localhost:3006/users";
const msg = document.getElementById("msg");
function show(text, cls) { msg.textContent = text; msg.className = cls; }

document.getElementById("form").addEventListener("submit", async function (e) {
  e.preventDefault();
  const user = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    password: document.getElementById("password").value
  };
  try {
    // 1. Duplicate check: GET /users?email=...
    const check = await axios.get(API, { params: { email: user.email } });
    if (check.data.length > 0) { show("Email already registered.", "err"); return; }

    // 2. Not found -> POST the new user
    await axios.post(API, user);
    show("Registration successful!", "ok");
    this.reset();
  } catch (err) {
    show("Something went wrong. Is JSON Server running?", "err");
  }
});
