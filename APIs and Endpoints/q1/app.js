const API = "http://localhost:3001/products";
let currentRequest = null;                      // keep last request so we can cancel it

function search(term) {
  if (currentRequest) currentRequest.abort();   // ignore outdated responses
  $("#loading").show();                         // show loading indicator

  currentRequest = $.ajax({
    url: API,
    method: "GET",
    data: { q: term },                          // sends ?q=term (json-server full-text search)
    success: function (products) {
      const $r = $("#results").empty();
      if (products.length === 0) { $r.html("<p>No products found</p>"); return; }
      products.forEach(p => {
        $r.append(`<article class="item"><img src="${p.image}" width="60" height="60" alt="${p.name}">
                   <div><strong>${p.name}</strong><br>₹${p.price}</div></article>`);
      });
    },
    error: function (xhr, status) {
      if (status !== "abort") $("#results").html("<p>Error loading products.</p>");
    },
    complete: function (xhr, status) { if (status !== "abort") $("#loading").hide(); }
  });
}

$("#search").on("input", function () { search($.trim($(this).val())); });  // fires on every keystroke
search("");                                                                  // initial load
