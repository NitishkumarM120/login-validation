function loginValidate() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("loginError");

  if (user === "" || pass === "") {
    error.innerHTML = "All fields are required";
    return false;
  }

  alert("Login Successful!");
  return true;
}

function resetPassword() {
  let newPass = document.getElementById("newPassword").value;
  let confirmPass = document.getElementById("confirmPassword").value;
  let error = document.getElementById("resetError");

  if (newPass === "" || confirmPass === "") {
    error.innerHTML = "All fields are required";
    return false;
  }

  if (newPass !== confirmPass) {
    error.innerHTML = "Passwords do not match";
    return false;
  }

  alert("Password reset successful!");
  window.location.href = "login.html";
  return false;
}
