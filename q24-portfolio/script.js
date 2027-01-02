const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const type = btn.getAttribute("data-filter");

    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    btn.classList.add("active");

    cards.forEach(function (card) {
      const cardType = card.getAttribute("data-type");
      if (type === "all" || type === cardType) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

const contactForm = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  statusMsg.textContent = "Thanks " + name + ", your message was noted.";
  contactForm.reset();
});