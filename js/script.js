\document.addEventListener("DOMContentLoaded", function () {


  const tabButtons = document.querySelectorAll(".tab-button");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const targetId = button.getAttribute("data-tab");

      tabButtons.forEach(function (tab) {
        tab.setAttribute("aria-pressed", "false");
      });

      tabPanels.forEach(function (panel) {
        panel.hidden = true;
      });

      button.setAttribute("aria-pressed", "true");

      const targetPanel = document.getElementById(targetId);

      if (targetPanel) {
        targetPanel.hidden = false;
      }
    });
  });


  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
      const answerId = question.getAttribute("aria-controls");
      const answer = document.getElementById(answerId);
      const shouldOpen =
        question.getAttribute("aria-expanded") !== "true";

      faqQuestions.forEach(function (item) {
        item.setAttribute("aria-expanded", "false");

        const panel = document.getElementById(
          item.getAttribute("aria-controls")
        );

        if (panel) panel.hidden = true;
      });

      if (shouldOpen && answer) {
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });


  const signupForm = document.getElementById("signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();

      document.getElementById("signup-status").textContent =
        "Demo signup complete. No information was sent or saved.";

      signupForm.reset();
    });
  }


  let itemCount = 0;
  const cartForm = document.getElementById("cart-form");

  if (cartForm) {
    cartForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const quantity = Number(
        document.getElementById("quantity").value
      );

      if (!Number.isInteger(quantity) || quantity < 1) {
        document.getElementById("cart-status").textContent =
          "Please enter a whole-number quantity of at least 1.";
        return;
      }

      itemCount += quantity;

      document.getElementById("cart-status").textContent =
        "Demo cart: " + itemCount +
        (itemCount === 1 ? " item" : " items");
    });
  }

});


const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
  question.addEventListener("click", function () {
    const answerId = question.getAttribute("aria-controls");
    const answer = document.getElementById(answerId);

    const isOpen = question.getAttribute("aria-expanded") === "true";


    faqQuestions.forEach(function (item) {
      item.setAttribute("aria-expanded", "false");

      const panel = document.getElementById(
        item.getAttribute("aria-controls")
      );

      if (panel) {
        panel.hidden = true;
      }
    });


    if (!isOpen && answer) {
      question.setAttribute("aria-expanded", "true");
      answer.hidden = false;
    }
  });
});