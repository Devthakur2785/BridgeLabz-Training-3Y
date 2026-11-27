$(function () {

  // 1. Click a manager -> highlight direct reports (matched by data-manager = manager's data-id)
  $(".manager").click(function () {
    $(".employee").removeClass("hl");
    $('.employee[data-manager="' + $(this).data("id") + '"]').addClass("hl");
  });

  // 2. Hover employee -> show contact info in the NEXT sibling element
  $(".employee").hover(
    function () { $(this).next(".contact").slideDown(120); },
    function () { $(this).next(".contact").slideUp(120); }
  );

  // 3. Click department -> colour all its members using .children()
  $(".dept-title").click(function () {
    $(this).siblings(".team").children(".employee").css("background", "#d6e8ff");
  });

  // 4. Random employee -> highlight his/her siblings
  $("#randomBtn").click(function () {
    var $all = $(".employee");
    var $pick = $all.eq(Math.floor(Math.random() * $all.length));
    $all.removeClass("sib").css("background", "");
    $pick.siblings(".employee").addClass("sib");       // .siblings() = same-parent elements
    alert("Selected: " + $pick.text());
  });

  // 5. Collapse/expand: go to parent section, find its team list, toggle it
  $(".toggle").click(function () {
    $(this).parent().find(".team").slideToggle();
  });
});
