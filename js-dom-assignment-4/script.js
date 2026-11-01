// ==========================================
// Student: IB AFRIDI (Ishaq Afridi)
// Batch: SMIT Web & App Development (Batch 6)
// Course: JavaScript DOM Assignment #4 - classList Manipulation
// ==========================================

// ------------------------------------------
// Task Elements Selection
// ------------------------------------------
var targetParagraph = document.getElementById("targetParagraph");
var addHighlightBtn = document.getElementById("addHighlightBtn");
var removeHighlightBtn = document.getElementById("removeHighlightBtn");
var toggleHighlightBtn = document.getElementById("toggleHighlightBtn");
var checkHighlightBtn = document.getElementById("checkHighlightBtn");
var buyNowBtn = document.getElementById("buyNowBtn");
var darkModeToggleBtn = document.getElementById("darkModeToggleBtn");

// ------------------------------------------
// Task 1: Add a Class
// ------------------------------------------
addHighlightBtn.onclick = function () {
  targetParagraph.classList.add("highlight");
};

// ------------------------------------------
// Task 2: Remove a Class
// ------------------------------------------
removeHighlightBtn.onclick = function () {
  targetParagraph.classList.remove("highlight");
};

// ------------------------------------------
// Task 3: Toggle a Class
// ------------------------------------------
toggleHighlightBtn.onclick = function () {
  targetParagraph.classList.toggle("highlight");
};

// ------------------------------------------
// Task 4: Check Class Exists
// ------------------------------------------
checkHighlightBtn.onclick = function () {
  if (targetParagraph.classList.contains("highlight")) {
    alert("Class exists");
  } else {
    alert("Class not exists");
  }
};

// ------------------------------------------
// Task 5: Button Active State (Real World)
// ------------------------------------------
buyNowBtn.onclick = function () {
  buyNowBtn.classList.toggle("active-btn");
};

// ------------------------------------------
// Task 6: Dark Mode (Industry Example)
// ------------------------------------------
darkModeToggleBtn.onclick = function () {
  document.body.classList.toggle("dark-mode");
};
