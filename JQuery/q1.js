$(document).ready(function () {   // run only after the DOM is fully loaded

  // 1. Personalised greeting based on the current hour
  var hour = new Date().getHours();
  var text = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  $("#greeting").text(text + ", Visitor!");           // .text() replaces element content

  // 2. Change greeting to a random motivational quote
  var quotes = [
    "Believe you can and you're halfway there.",
    "Dream big, work hard, stay focused.",
    "Small steps every day lead to big results.",
    "The best time to start is now.",
    "Success is the sum of small efforts repeated daily."
  ];
  $("#changeBtn").click(function () {
    var q = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text(q).addClass("quote");          // .addClass() adds a CSS class
  });

  // 3. Toggle visibility of the welcome message
  $("#toggleBtn").click(function () {
    $("#welcome").toggle();                            // .toggle() shows/hides
  });

  // 4. Alert when greeting is clicked
  $("#greeting").click(function () {
    alert("You clicked: " + $(this).text());           // $(this) = clicked element
  });
});
