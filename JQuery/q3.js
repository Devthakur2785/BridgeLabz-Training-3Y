$(function () {

  // 1. Click question -> toggle its answer (next sibling)
  $(".q").click(function () { $(this).next(".a").slideToggle(200); });

  // 2. Hover -> change question colour
  $(".q").hover(
    function () { $(this).css("color", "crimson"); },
    function () { $(this).css("color", ""); }          // "" removes the inline style
  );

  // 3. Double click -> collapse every answer
  $(".q").dblclick(function () { $(".a").slideUp(200); });

  // 4. Focus in an answer input -> highlight the parent FAQ item
  $(".a input").focus(function () { $(this).closest(".faq-item").addClass("focused"); });

  // 5. Blur -> reset background
  $(".a input").blur(function () { $(this).closest(".faq-item").removeClass("focused"); });
});
