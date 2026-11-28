"use strict";

const NAME_STORAGE_KEY = "ibAfridi.domAssignment8.name";
const DARK_MODE_STORAGE_KEY = "ibAfridi.domAssignment8.darkMode";

const nameInput = document.getElementById("name-input");
const savedNameParagraph = document.getElementById("saved-name");
const statusMessage = document.getElementById("status-message");

const saveNameButton = document.getElementById("save-name-button");
const removeNameButton = document.getElementById("remove-name-button");
const darkModeButton = document.getElementById("dark-mode-button");
const clearDataButton = document.getElementById("clear-data-button");

// Read a value from localStorage and convert JSON data back to JavaScript.
function getStoredValue(key) {
  const storedValue = localStorage.getItem(key);

  if (storedValue === null) {
    return null;
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    // Return the value as-is if it is not valid JSON.
    return storedValue;
  }
}

function displaySavedName(name) {
  if (typeof name === "string" && name.trim().length > 0) {
    savedNameParagraph.textContent = name;
  } else {
    savedNameParagraph.textContent = "No name saved yet.";
  }
}

function showStatus(text, type) {
  statusMessage.textContent = text;
  statusMessage.className = "status-message";

  if (type) {
    statusMessage.classList.add(type);
  }
}

function applyDarkMode(isEnabled) {
  document.body.classList.toggle("dark-mode", isEnabled);
  darkModeButton.setAttribute("aria-pressed", String(isEnabled));
}

// Tasks 2 and 5: Load saved name and dark-mode preference when the page opens.
const storedName = getStoredValue(NAME_STORAGE_KEY);
displaySavedName(storedName);

const storedDarkMode = getStoredValue(DARK_MODE_STORAGE_KEY);
applyDarkMode(storedDarkMode === true);

// Tasks 1 and 3: Save a new name or update the saved name.
saveNameButton.addEventListener("click", function () {
  const name = nameInput.value.trim();

  if (name.length === 0) {
    showStatus("Please enter a name before saving.", "error");
    nameInput.focus();
    return;
  }

  localStorage.setItem(NAME_STORAGE_KEY, JSON.stringify(name));
  displaySavedName(name);
  showStatus("Name saved successfully.", "success");
});

// Task 4: Remove the saved name and clear its paragraph.
removeNameButton.addEventListener("click", function () {
  localStorage.removeItem(NAME_STORAGE_KEY);
  nameInput.value = "";
  savedNameParagraph.textContent = "";

  showStatus("Saved name removed.", "success");
});

// Task 5: Toggle dark mode and save its state for the next page visit.
darkModeButton.addEventListener("click", function () {
  const isDarkModeEnabled = !document.body.classList.contains("dark-mode");

  applyDarkMode(isDarkModeEnabled);
  localStorage.setItem(
    DARK_MODE_STORAGE_KEY,
    JSON.stringify(isDarkModeEnabled),
  );

  showStatus(
    isDarkModeEnabled ? "Dark mode enabled." : "Dark mode disabled.",
    "success",
  );
});

// Task 6: Clear all localStorage data and reset the page's displayed state.
clearDataButton.addEventListener("click", function () {
  localStorage.clear();

  nameInput.value = "";
  savedNameParagraph.textContent = "";
  applyDarkMode(false);

  showStatus("All local storage data has been cleared.", "success");
});
