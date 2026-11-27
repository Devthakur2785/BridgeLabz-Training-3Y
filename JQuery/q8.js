$(function () {
  var n = 5;
  function postHtml(title, cls) {
    return '<article class="post ' + (cls || "") + '"><h3>' + title + '</h3><p>New content here.</p>' +
           '<button class="tb">Tag Before</button><button class="ta">Tag After</button></article>';
  }

  $("#addPost").click(function () { $("#posts").append(postHtml("Post #" + (++n))); });          // 1. append = add at END
  $("#prependPost").click(function () { $("#posts").prepend(postHtml("Featured Post #" + (++n), "featured")); }); // 2. prepend = add at START
  $("#removeLast").click(function () { $("#posts .post:last").remove(); });                      // 3. remove last

  // 4. Delegated handlers (work for posts added later). .before()/.after() insert a sibling element
  function tag() { return $('<span class="tag"></span>').text("#" + ($("#tagText").val() || "tag")); }
  $("#posts").on("click", ".tb", function () { $(this).siblings("h3").before(tag()); });  // tag BEFORE the title
  $("#posts").on("click", ".ta", function () { $(this).siblings("h3").after(tag()); });   // tag AFTER the title

  // 5. Highlight posts containing keyword (:contains-style check via .filter())
  $("#highlight").click(function () {
    var k = $.trim($("#keyword").val()).toLowerCase();
    $(".post").removeClass("kw");
    if (!k) return;
    $(".post").filter(function () { return $(this).text().toLowerCase().indexOf(k) !== -1; }).addClass("kw");
  });
});
