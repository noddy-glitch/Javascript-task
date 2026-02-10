// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("toastButton");
  const toast = document.getElementById("toast");

  button.addEventListener("click", () => {
    toast.classList.add("show");

    // Hide toast after 3 seconds
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  });
});
