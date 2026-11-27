$(function () {
  var registered = ["admin@site.com", "test@site.com", "user@site.com", "john@site.com", "mary@site.com"];

  // Show error: red border via .css(), message in the span next to the field
  function bad($f, $e, m) { $f.css("border", "2px solid red"); $e.text(m); return false; }
  function good($f, $e)   { $f.css("border", "2px solid green"); $e.text(""); return true; }

  $("#regForm").submit(function (e) {
    e.preventDefault();                                 // stop real form submission
    $("#success").text("");
    var name = $.trim($("#name").val());
    var email = $.trim($("#email").val()).toLowerCase();
    var pass = $("#password").val();
    var ok = true;

    // 1. Name not empty
    ok = (name ? good($("#name"), $("#nameErr")) : bad($("#name"), $("#nameErr"), "Name is required")) && ok;

    // 2. Email: valid format (regex) + uniqueness (array lookup)
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email))                       ok = bad($("#email"), $("#emailErr"), "Invalid email format") && ok;
    else if ($.inArray(email, registered) > -1) ok = bad($("#email"), $("#emailErr"), "Email already registered") && ok;
    else                                       good($("#email"), $("#emailErr"));

    // 3. Password minimum 8 characters
    ok = (pass.length >= 8 ? good($("#password"), $("#passErr")) : bad($("#password"), $("#passErr"), "Minimum 8 characters")) && ok;

    // 4. All valid -> success message
    if (ok) {
      registered.push(email);
      $("#success").text("Registration successful! Welcome, " + name + ".");
      this.reset();
      $("input").css("border", "");
    }
  });
});
