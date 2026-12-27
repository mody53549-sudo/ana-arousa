
document.addEventListener("DOMContentLoaded", () => {

  // REVIEWS SLIDER

  const reviewsContainer = document.getElementById("reviewsContainer");
  const prevButton = document.getElementById("prevReview");
  const nextButton = document.getElementById("nextReview");

  if (reviewsContainer && prevButton && nextButton) {

    const reviewCards = Array.from(
      reviewsContainer.querySelectorAll(".review-card")
    );

    let currentIndex = 0;

    function showReview(index) {

      reviewCards.forEach((card, i) => {
        card.style.display = i === index ? "flex" : "none";
      });

    }

    if (reviewCards.length > 0) {

      showReview(currentIndex);

      nextButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % reviewCards.length;
        showReview(currentIndex);
      });

      prevButton.addEventListener("click", () => {
        currentIndex =
          (currentIndex - 1 + reviewCards.length) % reviewCards.length;

        showReview(currentIndex);
      });

    }

  }

  // SMOOTH NAVIGATION

  document.querySelectorAll('.navbar a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

});
