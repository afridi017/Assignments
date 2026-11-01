// ==========================================
// Student: IB AFRIDI (Ishaq Afridi)
// Batch: SMIT Web & App Development (Batch 6)
// Course: JavaScript DOM Assignment #1 - DOM Basics
// ==========================================

// ------------------------------------------
// Task 1: Change Text Using JavaScript
// ------------------------------------------
var mainHeading = document.getElementById("mainHeading");
mainHeading.innerText = "Welcome to JavaScript DOM";

// ------------------------------------------
// Task 2: Change Paragraph Text on Button Click
// ------------------------------------------
var task2Paragraph = document.getElementById("task2Paragraph");
var task2Btn = document.getElementById("task2Btn");

task2Btn.onclick = function () {
  task2Paragraph.innerText = "Paragraph text changed!";
};

// ------------------------------------------
// Task 3: Change Background Color on Button Click
// ------------------------------------------
var task3Btn = document.getElementById("task3Btn");

task3Btn.onclick = function () {
  document.body.style.backgroundColor = "lightblue";
};

// ------------------------------------------
// Task 4: Show Alert Message on Button Click
// ------------------------------------------
var task4Btn = document.getElementById("task4Btn");

task4Btn.onclick = function () {
  alert("DOM is working!");
};

// ------------------------------------------
// Task 5: Update Text Using Input Field
// ------------------------------------------
var userInput = document.getElementById("userInput");
var task5Btn = document.getElementById("task5Btn");
var task5Paragraph = document.getElementById("task5Paragraph");

task5Btn.onclick = function () {
  var textValue = userInput.value;

  if (textValue.trim() !== "") {
    task5Paragraph.innerText = textValue;
  } else {
    task5Paragraph.innerText = "Please enter text in the input field above!";
  }
};
