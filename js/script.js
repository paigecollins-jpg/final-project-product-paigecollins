$(function () {
  $(".tab-button").on("click", function () {
    const button = $(this);
    const targetId = button.attr("data-tab");

    $(".tab-button").attr("aria-pressed", "false");
    button.attr("aria-pressed", "true");
    $(".tab-panel").prop("hidden", true);
    $("#" + targetId).prop("hidden", false);
  });


  $(".faq-question").on("click", function () {
    const question = $(this);
    const answer = $("#" + question.attr("aria-controls"));
    const shouldOpen = question.attr("aria-expanded") !== "true";

    $(".faq-question").attr("aria-expanded", "false");
    $(".faq-answer").prop("hidden", true);

    if (shouldOpen) {
      question.attr("aria-expanded", "true");
      answer.prop("hidden", false);
    }
  });


  $("#signup-form").on("submit", function (event) {
    event.preventDefault();
    $("#signup-status").text("Demo signup complete. No information was sent or saved.");
    this.reset();
  });


  let itemCount = 0;
  $("#cart-form").on("submit", function (event) {
    event.preventDefault();
    const quantity = Number($("#quantity").val());

    if (!Number.isInteger(quantity) || quantity < 1) {
      $("#cart-status").text("Please enter a whole-number quantity of at least 1.");
      return;
    }

    itemCount += quantity;
    $("#cart-status").text("Demo cart: " + itemCount + (itemCount === 1 ? " item" : " items"));
  });
});
