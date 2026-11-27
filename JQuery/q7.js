$(function () {
  var $items = $(".course");
  $items.each(function () { $(this).data("orig", $(this).text()); });  // remember original text

  function update() {
    var term = $.trim($("#search").val()).toLowerCase();
    var matched = 0;
    $items.each(function () {
      var orig = $(this).data("orig");
      var idx = orig.toLowerCase().indexOf(term);
      var isMatch = term === "" || idx !== -1;
      $(this).toggle(isMatch);                          // 3. show matches, hide the rest
      if (isMatch) matched++;
      if (term !== "" && idx !== -1) {                  // 2. wrap matched part and style via .css()
        var end = idx + term.length;
        $(this).html(orig.slice(0, idx) + "<span>" + orig.slice(idx, end) + "</span>" + orig.slice(end));
        $(this).find("span").css({ "background-color": "yellow", "font-weight": "bold" });
      } else {
        $(this).text(orig);
      }
    });
    $("#count").text(matched);                          // 4. dynamic count
  }

  $("#search").keyup(update);                           // 1. real-time filtering
  $("#clear").click(function () { $("#search").val(""); update(); });  // 5. reset
  update();
});
