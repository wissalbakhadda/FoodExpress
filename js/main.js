// FoodExpress : Main script

// Highlight the active navigation link
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("nav ul li a");
  const current = window.location.pathname.split("/").pop();

  links.forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.style.color = "#f18f01";
      link.style.fontWeight = "bold";
    }
  });
});

// Display a confirmation message when a form is submitted
function confirmSubmission(event) {
  event.preventDefault();
  alert("Thank you! Your request has been sent.");
  event.target.reset();
}
