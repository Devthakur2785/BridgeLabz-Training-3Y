// 5. jQuery.noConflict(true) hands back the last loaded jQuery and restores the previous one.
var $v2 = jQuery.noConflict(true);   // 3.7.1 captured; jQuery/$ now point to 1.12.4 again
var $v1 = jQuery.noConflict(true);   // 1.12.4 captured; globals jQuery/$ released

// ---------- Version 1 (1.12.4): carousel + active widget highlight ----------
$v1(function () {
  var $s = $v1(".cslide"), i = 0;
  $s.eq(0).show();
  setInterval(function () {                    // 1. rotate every 3 seconds
    $s.eq(i).fadeOut(300);
    i = (i + 1) % $s.length;
    $s.eq(i).fadeIn(300);
  }, 3000);

  $v1(".widget").click(function () {           // 3. mark the clicked widget as active
    $v1(".widget").removeClass("active");
    $v1(this).addClass("active");
  });
});

// ---------- Version 2 (3.7.1): modal + tooltips ----------
$v2(function () {
  $v2("#versions").text("Running jQuery " + $v1.fn.jquery + " (carousel, highlight) and jQuery " + $v2.fn.jquery + " (modal, tooltip)");

  $v2(".notify").on("click", function () {     // 2. open modal popup
    $v2("#modalText").text("You have 3 new notifications!");
    $v2("#overlay, #modal").fadeIn(200);
  });
  $v2("#closeModal, #overlay").on("click", function () { $v2("#overlay, #modal").fadeOut(200); });

  $v2("[data-tip]")                            // 4. tooltip on hover, follows the mouse
    .on("mouseenter", function () { $v2("#tooltip").text($v2(this).data("tip")).show(); })
    .on("mousemove",  function (e) { $v2("#tooltip").css({ top: e.pageY + 12, left: e.pageX + 12 }); })
    .on("mouseleave", function () { $v2("#tooltip").hide(); });
});
