
const authForm = document.getElementById("authForm");
const nameField = document.getElementById("nameField");
const confirmField = document.getElementById("confirmField");
const strengthBox = document.getElementById("strengthBox");

const heading = document.getElementById("heading");
const subheading = document.getElementById("subheading");
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const switchLabel = document.getElementById("switchLabel");
const switchBtn = document.getElementById("switchBtn");
const submitBtn = document.getElementById("submitBtn");
const forgotBtn = document.getElementById("forgotBtn");
const showPasswordBtn = document.getElementById("showPassword");
const themeToggle = document.getElementById("themeToggle");
const message = document.getElementById("message");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const dashboard = document.getElementById("dashboard");
const authCard = document.getElementById("authCard");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

let mode = "login";

function getAccount() {
  try {
    return JSON.parse(localStorage.getItem("novaAccount")) || null;
  } catch {
    return null;
  }
}

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = "message " + type;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.querySelectorAll(".field input").forEach(el => {
    el.classList.remove("invalid");
  });
  setMessage("");
}

function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.add("invalid");
}

function switchMode(newMode) {
  mode = newMode;
  clearErrors();

  const signup = mode === "signup";

  nameField.hidden = !signup;
  confirmField.hidden = !signup;
  strengthBox.hidden = !signup;
  forgotBtn.hidden = signup;

  heading.textContent = signup ? "Create Account" : "Welcome Back";
  subheading.textContent = signup
    ? "Join NovaAuth and get started"
    : "Login to access your account";

  submitBtn.textContent = signup ? "Create My Account" : "Login to Account";

  loginTab.classList.toggle("active", !signup);
  signupTab.classList.toggle("active", signup);

  switchLabel.textContent = signup
    ? "Already have an account?"
    : "Don't have an account?";

  switchBtn.textContent = signup ? "Login" : "Sign Up";

  passwordInput.autocomplete = signup ? "new-password" : "current-password";
}

loginTab.addEventListener("click", () => switchMode("login"));
signupTab.addEventListener("click", () => switchMode("signup"));

switchBtn.addEventListener("click", () => {
  switchMode(mode === "login" ? "signup" : "login");
});

showPasswordBtn.addEventListener("click", () => {
  const hidden = passwordInput.type === "password";
  passwordInput.type = hidden ? "text" : "password";
  showPasswordBtn.textContent = hidden ? "Hide" : "Show";
});

passwordInput.addEventListener("input", () => {
  if (mode !== "signup") return;

  const password = passwordInput.value;
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const bar = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");

  const levels = [
    { label: "Very Weak", width: "20%", color: "#ff6b81" },
    { label: "Weak", width: "40%", color: "#ff9f43" },
    { label: "Medium", width: "60%", color: "#feca57" },
    { label: "Strong", width: "80%", color: "#48dbfb" },
    { label: "Very Strong", width: "100%", color: "#39d98a" }
  ];

  const level = levels[Math.max(0, score - 1)];

  bar.style.width = password.length ? level.width : "0";
  bar.style.background = level.color;
  text.textContent = password.length ? level.label : "Password strength";
});

function validateForm() {
  clearErrors();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  let valid = true;

  if (mode === "signup" && name.length < 2) {
    showError(nameInput, "nameError", "Enter your full name.");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError(emailInput, "emailError", "Enter a valid email address.");
    valid = false;
  }

  if (password.length < 8) {
    showError(passwordInput, "passwordError", "Password must be at least 8 characters.");
    valid = false;
  }

  if (mode === "signup" && password !== confirm) {
    showError(confirmInput, "confirmError", "Passwords do not match.");
    valid = false;
  }

  return valid;
}

authForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    setMessage("Please fix the errors above.", "error-message");
    return;
  }

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  if (mode === "signup") {
    const account = getAccount();

    if (account && account.email === email) {
      setMessage("This email already has a demo account. Please login.", "error-message");
      return;
    }

    // Demo only: never store real credentials in LocalStorage.
    localStorage.setItem("novaAccount", JSON.stringify({
      name: name,
      email: email,
      demoPassword: password
    }));

    setMessage("Account created! Please login.", "success");
    authForm.reset();
    switchMode("login");
    return;
  }

  const account = getAccount();

  if (!account || account.email !== email || account.demoPassword !== password) {
    setMessage("Incorrect demo login or account not found. Please sign up first.", "error-message");
    return;
  }

  const session = {
    name: account.name,
    email: account.email
  };

  if (document.getElementById("remember").checked) {
    localStorage.setItem("novaSession", JSON.stringify(session));
  } else {
    sessionStorage.setItem("novaSession", JSON.stringify(session));
  }

  openDashboard(session);
});

function openDashboard(session) {
  authCard.hidden = true;
  dashboard.hidden = false;
  userName.textContent = session.name;
  userEmail.textContent = session.email;
}

function logout() {
  localStorage.removeItem("novaSession");
  sessionStorage.removeItem("novaSession");

  dashboard.hidden = true;
  authCard.hidden = false;
  authForm.reset();
  switchMode("login");
  setMessage("You have logged out successfully.", "success");
}

logoutBtn.addEventListener("click", logout);

forgotBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (!email) {
    setMessage("Enter your email first to simulate password reset.", "error-message");
    emailInput.focus();
    return;
  }

  setMessage("Demo: Password reset would be sent to " + email, "success");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");

  themeToggle.textContent = light ? "🌙 Dark" : "☀️ Light";

  localStorage.setItem("novaTheme", light ? "light" : "dark");
});

const savedTheme = localStorage.getItem("novaTheme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "🌙 Dark";
}

try {
  const savedSession = JSON.parse(localStorage.getItem("novaSession"));
  const temporarySession = JSON.parse(sessionStorage.getItem("novaSession"));

  if (savedSession || temporarySession) {
    openDashboard(savedSession || temporarySession);
  }
} catch {
  localStorage.removeItem("novaSession");
  sessionStorage.removeItem("novaSession");
}
