const feedbackSection = document.querySelector(".feedback");
const ratingSection = document.querySelector(".rating");
const selectedRatingDisplay = document.querySelector("#selected-rating");
const form = document.querySelector("#rating-form");
const feedbackHeading = document.querySelector(".feedback__heading");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Capture the current form data at the time of submission.
  const formData = new FormData(form);

  const selectedRating = formData.get("rating");

  selectedRatingDisplay.textContent = selectedRating;

  feedbackSection.hidden = false;
  ratingSection.hidden = true;

  // This helps assistive technology announce the new application state.
  feedbackHeading.focus();
});
