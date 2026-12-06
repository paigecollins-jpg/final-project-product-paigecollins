
document.addEventListener("DOMContentLoaded", function () {


  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {

      const answerId = question.getAttribute("aria-controls");
      const answer = document.getElementById(answerId);
      const isOpen = question.getAttribute("aria-expanded") === "true";

     
      faqQuestions.forEach(function (otherQuestion) {
        otherQuestion.setAttribute("aria-expanded", "false");

        const otherAnswer = document.getElementById(
          otherQuestion.getAttribute("aria-controls")
        );

        if (otherAnswer) {
          otherAnswer.hidden = true;
        }
      });


      if (!isOpen && answer) {
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });


 
  document.querySelectorAll(".tab-button").forEach(function (button) {
  button.addEventListener("click", function () {

    const targetId = button.getAttribute("data-tab");

    document.querySelectorAll(".tab-button").forEach(function (tab) {
      tab.setAttribute("aria-pressed", "false");
    });

    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.hidden = true;
    });

    button.setAttribute("aria-pressed", "true");

    const targetPanel = document.getElementById(targetId);

    if (targetPanel) {
      targetPanel.hidden = false;
    }

  });
});

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {

      const targetId = button.getAttribute("data-tab");

      tabButtons.forEach(function (tab) {
        tab.setAttribute("aria-pressed", "false");
      });

      document.querySelectorAll(".tab-panel").forEach(function (panel) {
        panel.hidden = true;
      });

      button.setAttribute("aria-pressed", "true");

      const targetPanel = document.getElementById(targetId);

      if (targetPanel) {
        targetPanel.hidden = false;
      }
    });
  });



  const signupForm = document.getElementById("signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const status = document.getElementById("signup-status");

      if (status) {
        status.textContent =
          "Demo signup complete. No information was sent or saved.";
      }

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

      const status = document.getElementById("cart-status");

      if (!Number.isInteger(quantity) || quantity < 1) {
        status.textContent =
          "Please enter a whole-number quantity of at least 1.";
        return;
      }

      itemCount += quantity;

      status.textContent =
        "Demo cart: " + itemCount +
        (itemCount === 1 ? " item" : " items");
    });
  }

});