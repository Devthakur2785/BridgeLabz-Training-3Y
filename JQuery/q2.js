$(function () {

  // 4. Attribute selector: [data-discount] matches only products that HAVE the attribute
  $(".product[data-discount]").css("background", "#e6ffe6");

  // 1 + 5. Click product -> highlight; alert if data-stock is "0"
  $(".product").click(function () {
    $(this).toggleClass("highlight");
    if ($(this).data("stock") === 0) {                 // .data() reads data-stock
      alert($(this).find("h3").text() + " is out of stock!");
    }
  });

  // 2. Hover -> show extra details (mouseenter/mouseleave pair = .hover())
  $(".product").hover(
    function () { $(this).find(".details").slideDown(150); },
    function () { $(this).find(".details").slideUp(150); }
  );

  // 3. Favorite icon toggles "selected"
  $(".fav").click(function (e) {
    e.stopPropagation();                               // don't trigger the product's click handler
    $(this).toggleClass("selected");
  });
});
