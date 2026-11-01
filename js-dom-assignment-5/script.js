// ==========================================
// Student: IB AFRIDI (Ishaq Afridi)
// Batch: SMIT Web & App Development (Batch 6)
// Course: JavaScript DOM Assignment #5 - Event Listeners
// ==========================================

// ------------------------------------------
// Task 1: Button Click Event
// ------------------------------------------
var alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", function () {
  alert("Button Clicked Successfully");
});

// ------------------------------------------
// Task 2: Change Text on Click
// ------------------------------------------
var task2Paragraph = document.getElementById("task2Paragraph");
var changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function () {
  task2Paragraph.innerText = "Text Updated Successfully";
});

// ------------------------------------------
// Task 3: Background Color Change
// ------------------------------------------
var bgChangeBtn = document.getElementById("bgChangeBtn");

bgChangeBtn.addEventListener("click", function () {
  document.body.style.backgroundColor = "#e0f2fe";
});

// ------------------------------------------
// Task 4: Input Event (Live Typing)
// ------------------------------------------
var liveInput = document.getElementById("liveInput");
var liveOutput = document.getElementById("liveOutput");

liveInput.addEventListener("input", function (event) {
  var textTyped = event.target.value;

  if (textTyped.trim() !== "") {
    liveOutput.innerText = textTyped;
  } else {
    liveOutput.innerText = "Live preview will appear here...";
  }
});

// ------------------------------------------
// Task 5: Mouse Events (mouseenter & mouseleave)
// ------------------------------------------
var hoverBox = document.getElementById("hoverBox");

hoverBox.addEventListener("mouseenter", function () {
  hoverBox.style.backgroundColor = "#16a34a";
  hoverBox.style.color = "#ffffff";
  hoverBox.innerText = "Mouse Inside!";
});

hoverBox.addEventListener("mouseleave", function () {
  hoverBox.style.backgroundColor = "#e2e8f0";
  hoverBox.style.color = "#334155";
  hoverBox.innerText = "Hover Over Me!";
});

// ------------------------------------------
// Task 6: Double Click Event
// ------------------------------------------
var dblClickBtn = document.getElementById("dblClickBtn");

dblClickBtn.addEventListener("dblclick", function () {
  alert("Double Click Detected");
});
