const BASE = "http://localhost:3004";

// Fetch one endpoint; on failure return null (so one failure doesn't reject Promise.all)
function getCount(endpoint) {
  return fetch(`${BASE}/${endpoint}`)
    .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then(data => data.length)
    .catch(() => null);
}

// Load all three requests simultaneously
Promise.all([getCount("users"), getCount("orders"), getCount("products")])
  .then(([users, orders, products]) => {
    const values = { users, orders, products };
    let failed = false;
    for (const id in values) {
      const el = document.getElementById(id);
      el.classList.remove("skeleton");               // remove skeleton placeholder
      if (values[id] === null) { el.textContent = "N/A"; failed = true; }
      else el.textContent = values[id];
    }
    if (failed) document.getElementById("warning").style.display = "block";
  });
