// auth.js

import { signupUser, loginUser } from "./firebase.js";

// Toggle Forms
window.showSignup = () => {
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
};

window.showLogin = () => {
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
};

// SIGNUP
window.signup = async function () {
  const name = signupName.value;
  const email = signupEmail.value;
  const password = signupPassword.value;

  try {
    await signupUser(name, email, password);

    alert("Signup Successful! Please login.");
    showLogin();

  } catch (error) {
    alert(error.message);
  }
};

// LOGIN
window.login = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await loginUser(email, password);

    alert("Login Successful!");

    // 👉 Redirect to dashboard page
    window.location.href = "dashboard.html";

  } catch (error) {
    alert(error.message);
  }
};