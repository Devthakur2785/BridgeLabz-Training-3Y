$(function () {

  // Helper: the selector chosen in the dropdown (one banner or all)
  function target() { return $($("#target").val()); }

  // 1-4. Each button calls the matching jQuery effect on the chosen banner(s)
  $("#hide").click(function ()      { target().hide(); });
  $("#show").click(function ()      { target().show(); });
  $("#slideUp").click(function ()   { target().slideUp(400); });
  $("#slideDown").click(function () { target().slideDown(400); });
  $("#fadeOut").click(function ()   { target().fadeOut(600); });
  $("#fadeIn").click(function ()    { target().fadeIn(600); });

  // 5. Auto rotation: every 5s fade out current slide, fade in the next
  var $slides = $("#rotator .slide"), current = 0;
  $slides.eq(0).show();                                // show first slide initially
  setInterval(function () {
    $slides.eq(current).fadeOut(500);
    current = (current + 1) % $slides.length;          // wrap around to 0
    $slides.eq(current).fadeIn(500);
  }, 5000);
});
