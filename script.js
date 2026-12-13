
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const heading = document.getElementById("heading");
const nameLabel = document.getElementById("nameLabel");
const fullName = document.getElementById("fullName");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const authForm = document.getElementById("authForm");
const subtitle = document.querySelector(".subtitle");

loginTab.addEventListener("click", function () {
  heading.textContent = "Welcome Back";
  subtitle.textContent = "Login to your account";
  nameLabel.classList.add("hidden");
  fullName.classList.add("hidden");
  fullName.required = false;
  submitBtn.textContent = "Login";
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  message.textContent = "";
});

signupTab.addEventListener("click", function () {
  heading.textContent = "Create Account";
  subtitle.textContent = "Sign up to get started";
  nameLabel.classList.remove("hidden");
  fullName.classList.remove("hidden");
  fullName.required = true;
  submitBtn.textContent = "Sign Up";
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  message.textContent = "";
});

authForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (password.length < 6) {
    message.style.color = "red";
    message.textContent = "Password must be at least 6 characters";
    return;
  }

  if (signupTab.classList.contains("active")) {
    message.style.color = "green";
    message.textContent = "Signup demo successful!";
  } else {
    message.style.color = "green";
    message.textContent = "Login demo successful!";
  }

  console.log("Email:", email);
});

