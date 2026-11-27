$(function () {
  var enabled = false;

  // 5. Insert a success message into the DOM
  function msg(t) {
    var $m = $("<p>").text(t).prependTo("#messages");   // create element + insert
    setTimeout(function () { $m.fadeOut(400, function () { $(this).remove(); }); }, 3000);
  }

  // 1 & 2. Subscribe / Unsubscribe = enable / disable notifications
  $("#subscribe").click(function () {
    enabled = true;  $("#status").text("ON");  msg("Notifications enabled.");
  });
  $("#unsubscribe").click(function () {
    enabled = false; $("#status").text("OFF"); msg("Notifications disabled.");
  });

  // Attach events to one topic. Used for existing AND newly created topics (3)
  function bindTopic($li) {
    // .on("click.topic") uses a namespace so .off("click.topic") removes only this handler
    $li.on("click.topic", function () {
      if (!enabled) { msg("Enable notifications first."); return; }
      $(this).toggleClass("subscribed");
      msg("Toggled topic: " + $(this).clone().children().remove().end().text().trim());
    });
    // 4. Remove button: detach the click handler with .off(), then delete the item
    $li.find(".remove").on("click", function (e) {
      e.stopPropagation();
      var name = $li.clone().children().remove().end().text().trim();
      $li.off("click.topic");                           // detach topic's click event
      $li.fadeOut(300, function () { $(this).remove(); });
      msg("Removed subscription: " + name);
    });
  }
  bindTopic($(".topic"));

  // 3. Dynamically add a topic and attach events with .on()
  $("#addTopic").click(function () {
    var name = $.trim($("#newTopic").val());
    if (!name) return;
    var $li = $('<li class="topic"></li>').text(name + " ")
              .append('<button class="remove">Remove</button>');
    $("#topics").append($li);
    bindTopic($li);
    $("#newTopic").val("");
    msg("Topic added: " + name);
  });
});
