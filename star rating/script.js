const stars = document.querySelectorAll(".stars span");
console.log(stars);

const ratingValue = document.getElementById("rating-value");
let selectedRating = 0;

stars.forEach(star => {
  // Highlight on hover
  star.addEventListener("mouseover", () => {
    for (let i = 0; i < star.dataset.value; i++) {
      stars[i].classList.add("hover");
    }
  });

  // Remove hover when mouse leaves
  star.addEventListener("mouseout", () => {
    stars.forEach(s => s.classList.remove("hover"));
    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add("selected");
    }
  });

  // Set rating on click
  star.addEventListener("click", () => {
    selectedRating = star.dataset.value;
    ratingValue.textContent = `Rating: ${selectedRating}`;
    stars.forEach(s => s.classList.remove("selected"));
    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add("selected");
    }
  });
});
