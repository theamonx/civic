document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.querySelector(".btn-red");
  logoutBtn.addEventListener("click", () => {
    alert("You have been logged out!");
    // redirect to login page or clear session in real app
  });
});
