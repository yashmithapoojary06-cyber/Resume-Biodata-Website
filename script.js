// JavaScript: update the footer year and add print buttons.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // jQuery: show a small welcome effect when the page loads.
  if (window.jQuery) {
    $(".card").hide().fadeIn(450);
  }

  // JavaScript event handling for printing the current page.
  const printResume = document.getElementById("printResume");
  const printBio = document.getElementById("printBio");

  if (printResume) {
    printResume.addEventListener("click", function () {
      window.print();
    });
  }

  if (printBio) {
    printBio.addEventListener("click", function () {
      window.print();
    });
  }
});
