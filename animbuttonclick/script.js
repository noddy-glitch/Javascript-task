// document.querySelector(".ripple-button").addEventListener("click", function (e) {
//     const circle = document.createElement("span");
//     circle.classList.add("ripple");

//     const rect = button.getBoundingClientRect();
//     const size = Math.max(button.clientWidth, button.clientHeight);
//     const x = e.clientX - rect.left - size / 2;
//     const y = e.clientY - rect.top - size / 2;

//     circle.style.width = circle.style.height = `${size}px`;
//     circle.style.left = `${x}px`;
//     circle.style.top = `${y}px`;

//     button.appendChild(circle);

//     // Remove ripple after animation
//     circle.addEventListener("animationend", () => {
//       circle.remove();
//     });
  
// });

const btn =  document.querySelector(".ripple-button");
btn.addEventListener('click', () => {
  btn.classList.add("ripple");
  console.log('kjhg');
  
  //  setTimeout(() => {
  //   btn.classList.remove("ripple");
  // }, 6000);

  btn.addEventListener("animationend", () => {
  btn.classList.remove("ripple");
});
});
