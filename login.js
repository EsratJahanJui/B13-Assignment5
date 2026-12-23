const fixedUserName = "admin";
const fixedPassword = "admin123";

const userNameBtn = document.getElementById("username-btn");
const passwordBtn = document.getElementById("password-btn");
const signInBtn = document.getElementById("sign-in-btn");

signInBtn.addEventListener("click", function () {
  const userName = userNameBtn.value;
  const password = passwordBtn.value;
  if (userName === fixedUserName && password === fixedPassword) {
    window.location.href = "main.html";
  } else {
    alert("Invalid username or password!");
  }
});
// ===================
 