"use strict";

const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const clearButton = document.getElementById("clear-button");
const itemCounter = document.getElementById("item-counter");

const singleClickDelay = 500;
const pendingRemovalTimers = new Map();

// Update the total number of items.
function updateCounter() {
  const totalItems = itemList.children.length;
  itemCounter.textContent = `Total items: ${totalItems}`;
}

// Add a new item when the form is submitted.
itemForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const itemText = itemInput.value.trim();

  if (itemText.length === 0) {
    alert("Item cannot be empty");
    itemInput.focus();
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = itemText;
  listItem.title = "Single-click to delete; double-click to mark completed.";

  itemList.appendChild(listItem);

  itemInput.value = "";
  updateCounter();
  itemInput.focus();
});

// Event delegation: handle clicks on list items from the <ul>.
itemList.addEventListener("click", function (event) {
  const listItem = event.target.closest("li");

  if (!listItem || !itemList.contains(listItem)) {
    return;
  }

  // The double-click listener can cancel this pending removal.
  if (pendingRemovalTimers.has(listItem)) {
    return;
  }

  const timerId = window.setTimeout(function () {
    pendingRemovalTimers.delete(listItem);

    if (!itemList.contains(listItem)) {
      return;
    }

    listItem.remove();
    updateCounter();
  }, singleClickDelay);

  pendingRemovalTimers.set(listItem, timerId);
});

// Event delegation: a double-click toggles the completed class.
itemList.addEventListener("dblclick", function (event) {
  const listItem = event.target.closest("li");

  if (!listItem || !itemList.contains(listItem)) {
    return;
  }

  const timerId = pendingRemovalTimers.get(listItem);

  if (timerId !== undefined) {
    window.clearTimeout(timerId);
    pendingRemovalTimers.delete(listItem);
  }

  listItem.classList.toggle("completed");
});

// Remove all items and cancel any pending single-click removals.
clearButton.addEventListener("click", function () {
  for (const timerId of pendingRemovalTimers.values()) {
    window.clearTimeout(timerId);
  }

  pendingRemovalTimers.clear();

  while (itemList.firstElementChild !== null) {
    itemList.firstElementChild.remove();
  }

  updateCounter();
});
