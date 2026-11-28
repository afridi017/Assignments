const form = document.getElementById("validation-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("form-message");

let validationStarted = false;

// Tasks 2, 3 and 4: Check fields and return the first error.
function getValidationError() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name.length === 0) {
    return "Name is required";
  }

  if (!email.includes("@")) {
    return "Invalid Email";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  return "";
}

// Task 5: Display messages in the paragraph below the form.
function showMessage(text, type = "") {
  message.textContent = text;
  message.className = "message";

  if (type !== "") {
    message.classList.add(type);
  }
}

// Task 1: Handle submission without reloading the page.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  validationStarted = true;

  const error = getValidationError();

  if (error !== "") {
    showMessage(error, "error");
    return;
  }

  showMessage("Form Submitted Successfully", "success");
  alert("Form Submitted Successfully");
});

// Task 5: Update or clear errors while the user corrects inputs.
form.addEventListener("input", function () {
  if (!validationStarted) {
    return;
  }

  const error = getValidationError();

  if (error !== "") {
    showMessage(error, "error");
  } else {
    showMessage("");
  }
});

// Task 6: Clear messages and reset the validation state.
form.addEventListener("reset", function () {
  validationStarted = false;
  showMessage("");

  // The type="reset" button automatically restores all fields
  // to their initial empty values.
});
